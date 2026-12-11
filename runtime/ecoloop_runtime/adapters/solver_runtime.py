import time
from ..errors import ConfigurationError, HandlerNotConfigured
from ..plugin_loader import load_callable


class SolverRuntime:
    def invoke(self, slot, payload):
        if not slot.get("enabled"):
            raise ConfigurationError(
                f"Solver slot {slot.get('component_id')} is disabled"
            )
        adapter = slot.get("adapter")
        if adapter == "scipy_milp":
            return self._scipy_milp(slot, payload)
        entry = slot.get("plugin_entrypoint")
        if entry:
            return load_callable(entry)(payload, slot)
        raise HandlerNotConfigured(
            f"Solver adapter {adapter} is an architecture slot; bind and implement its domain adapter before execution."
        )

    def _scipy_milp(self, slot, payload):
        try:
            import numpy as np
            import scipy
            from scipy.optimize import Bounds, LinearConstraint, milp
            from scipy.sparse import lil_matrix
        except ImportError as exc:
            raise RuntimeError(
                "Install requirements-or.txt to use SciPy/HiGHS MILP"
            ) from exc
        vars_ = payload.get("variables", [])
        rows = payload.get("rows", [])
        objectives = payload.get("objectives", [])
        if not vars_ or not objectives:
            raise ConfigurationError("OptimizationInput needs variables and objectives")
        names = {v["id"] for v in vars_}
        if len(names) != len(vars_) or len({r["id"] for r in rows}) != len(rows):
            raise ConfigurationError("Duplicate variable or constraint ID")
        if len({o["id"] for o in objectives}) != len(objectives):
            raise ConfigurationError("Duplicate objective ID")
        by_id = {o["id"]: o for o in objectives}
        for expression in [*objectives, *rows]:
            labels = [t["var"] for t in expression["terms"]]
            if len(set(labels)) != len(labels) or not set(labels) <= names:
                raise ConfigurationError(
                    "Unknown or repeated variable in an expression"
                )
        constrained = {lim["objective_id"] for lim in payload.get("epsilon_limits", [])}
        if constrained - set(by_id) or set(by_id) - {objectives[0]["id"]} - constrained:
            raise ConfigurationError(
                "Each secondary objective requires an explicit epsilon bound"
            )
        index = {v["id"]: i for i, v in enumerate(vars_)}
        obj = objectives[0]
        c = np.zeros(len(vars_), dtype=float)
        for term in obj.get("terms", []):
            if term["var"] not in index:
                raise ConfigurationError(f"Unknown objective variable {term['var']}")
            c[index[term["var"]]] = float(term["coefficient"])
        sense = obj.get("sense", "min")
        c_solve = c if sense == "min" else -c
        lb = []
        ub = []
        integrality = []
        for v in vars_:
            lo = v.get("lower")
            hi = v.get("upper")
            lb.append(-np.inf if lo is None else float(lo))
            ub.append(np.inf if hi is None else float(hi))
            integrality.append(0 if v["domain"] == "continuous" else 1)
            if v["domain"] == "binary":
                lb[-1] = max(lb[-1], 0)
                ub[-1] = min(ub[-1], 1)
        A = lil_matrix((len(rows), len(vars_)), dtype=float)
        lows = []
        highs = []
        for ri, row in enumerate(rows):
            for term in row.get("terms", []):
                if term["var"] not in index:
                    raise ConfigurationError(
                        f"Unknown constraint variable {term['var']}"
                    )
                A[ri, index[term["var"]]] = float(term["coefficient"])
            lows.append(-np.inf if row.get("lower") is None else float(row["lower"]))
            highs.append(np.inf if row.get("upper") is None else float(row["upper"]))
        constraints = []
        if rows:
            constraints.append(
                LinearConstraint(A.tocsr(), np.array(lows), np.array(highs))
            )
        limits = payload.get("epsilon_limits", [])
        if limits:
            mats = []
            lo2 = []
            hi2 = []
            for lim in limits:
                target = by_id[lim["objective_id"]]
                if lim["unit"] != target["unit"]:
                    raise ConfigurationError("Epsilon bound unit must match objective")
                coeff = np.zeros(len(vars_))
                for term in target["terms"]:
                    coeff[index[term["var"]]] = term["coefficient"]
                constant = target["constant"]
                mats.append(coeff)
                lo2.append(-np.inf if lim["lower"] is None else lim["lower"] - constant)
                hi2.append(np.inf if lim["upper"] is None else lim["upper"] - constant)
            if mats:
                constraints.append(
                    LinearConstraint(np.vstack(mats), np.array(lo2), np.array(hi2))
                )
        options = slot.get("parameters", {})
        start = time.perf_counter()
        res = milp(
            c_solve,
            integrality=np.array(integrality),
            bounds=Bounds(np.array(lb), np.array(ub)),
            constraints=constraints or None,
            options={
                "time_limit": float(options.get("time_limit_seconds", 30)),
                "mip_rel_gap": float(options.get("relative_gap_limit", 0.01)),
            },
        )
        elapsed = time.perf_counter() - start
        status_map = {
            0: "optimal",
            1: "feasible" if res.x is not None else "no_solution",
            2: "infeasible",
            3: "unbounded",
            4: "error",
        }
        status = status_map.get(int(res.status), "error")
        has = res.x is not None
        values = []
        objective = None
        bound = None
        gap = None
        if has:
            values = [
                {"var": v["id"], "value": float(res.x[i])} for i, v in enumerate(vars_)
            ]
            objective = float(np.dot(c, res.x) + float(obj.get("constant", 0)))
            db = getattr(res, "mip_dual_bound", None)
            if db is not None and np.isfinite(db):
                bound = float((db if sense == "min" else -db) + obj.get("constant", 0))
            g = getattr(res, "mip_gap", None)
            if bound is not None:
                gap = abs(objective - bound) / max(abs(objective), 1e-10)
            elif g is not None and np.isfinite(g):
                gap = max(0.0, float(g))
            elif res.status == 0 and not any(integrality):
                bound = objective
                gap = 0.0
        return {
            "instance_id": payload["instance_id"],
            "solver": "H02",
            "solver_version": f"scipy-{scipy.__version__}",
            "native_status": str(res.message),
            "status": status,
            "has_incumbent": bool(has),
            "sense": sense,
            "values": values,
            "objective": objective,
            "best_bound": bound,
            "relative_gap": gap,
            "solve_seconds": float(elapsed),
            "scope_hash": payload["scope_hash"],
        }
