"""Replay the small, fully synthetic allocation example using SciPy and HiGHS."""
import argparse
import hashlib
import json
from datetime import datetime
from pathlib import Path
from time import perf_counter

import numpy as np
import scipy
from scipy.optimize import Bounds, LinearConstraint, milp

BASE = Path(__file__).resolve().parent
TOL = 1e-7


def digest(value):
    raw = json.dumps(value, sort_keys=True, separators=(",", ":"), allow_nan=False)
    return hashlib.sha256(raw.encode()).hexdigest()


def timestamp(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00"))



def scoped_fixture(data):
    """Construct the authorized fixture view before hashing or compiling a model."""
    permitted = {key:lot for key,lot in data["lots"].items() if lot["grant"]}
    return {"as_of":data["as_of"],"currency":data["currency"],"buyer":data["buyer"],
            "baseline":data["baseline"],"processor":data["processor"],"lots":permitted,
            "options":[opt for opt in data["options"] if opt["lot"] in permitted]}


def admission(data, opt):
    lot = data["lots"][opt["lot"]]
    buyer = data["buyer"]
    cutoff = timestamp(data["as_of"])
    if not lot["grant"]:
        return "fail", "sharing withdrawn"
    if timestamp(lot["valid_until"]) <= cutoff or not lot["sample_ref"] or lot["cotton"] is None:
        return "hold", "missing or expired lot assay"
    if (lot["method"], lot["basis"]) != (buyer["method"], buyer["basis"]):
        return "hold", "assay method or basis mismatch"
    if opt["arrive_min"] > buyer["delivery_deadline_min"]:
        return "fail", "prebooked lane arrives late"
    interval = lot["cotton"]
    if opt["step"] == "sort":
        p = data["processor"]
        if opt["lot"] != p["eligible_lot"] or interval[0] < p["min_input_cotton"]:
            return "fail", "processor input specification failed"
        if (not p["reference"] or not p["residue_destination"]
                or timestamp(p["valid_until"]) <= cutoff or p["output_cotton"] is None
                or (p["method"], p["basis"]) != (buyer["method"], buyer["basis"])):
            return "hold", "missing valid lot-specific output or residual evidence"
        interval = p["output_cotton"]
    if interval[1] < buyer["min_cotton_mass_fraction"]:
        return "fail", "entire cotton interval below buyer minimum"
    if interval[0] < buyer["min_cotton_mass_fraction"]:
        return "hold", "interval straddles buyer minimum"
    return "pass", "lot and pathway evidence accepted in fixture"


def checked_plan(d, s, usable, inputs, trips, virgin):
    # Reconstruct from the source fixture rather than multiplying the solver matrix.
    p, b = d["processor"], d["baseline"]
    demand = d["buyer"]["required_output_t"]
    delivered, cost, emissions = virgin, virgin*b["virgin_cost_per_t"], virgin*b["virgin_kgco2e_per_t"]
    used = {lot: 0.0 for lot in d["lots"]}
    processed = supplier_gain = 0.0
    residuals = {"nonnegative_virgin_t": max(0.0, -virgin)}
    allocations = []
    for o, tonnes, ntrips in zip(usable, inputs, trips):
        is_sort = o["step"] == "sort"
        out = tonnes * (p["guaranteed_yield"] if is_sort else 1.0)
        used[o["lot"]] += tonnes
        processed += tonnes if is_sort else 0.0
        delivered += out
        cost += tonnes*o["var_cost"] + ntrips*o["trip_cost"]
        emissions += tonnes*o["kgco2e_per_input_t"]
        supplier_gain += tonnes*(o["transfer_per_t"] - o["supplier_prep_per_t"])
        key = o["id"]
        residuals[key+"_vehicle_t"] = max(0.0, tonnes-ntrips*o["payload_t"], -tonnes)
        residuals[key+"_trip_domain"] = max(0.0, abs(ntrips-round(ntrips)), -ntrips, ntrips-1)
        if tonnes > TOL:
            lot = d["lots"][o["lot"]]
            cutoff = timestamp(d["as_of"])
            buyer = d["buyer"]
            interval = p["output_cotton"] if is_sort else lot["cotton"]
            qualified = (lot["grant"] and lot["sample_ref"] and timestamp(lot["valid_until"]) > cutoff
                         and (lot["method"], lot["basis"]) == (buyer["method"], buyer["basis"])
                         and interval and interval[0] >= buyer["min_cotton_mass_fraction"]
                         and o["arrive_min"] <= buyer["delivery_deadline_min"])
            if is_sort:
                qualified = (qualified and o["lot"] == p["eligible_lot"] and lot["cotton"]
                             and lot["cotton"][0] >= p["min_input_cotton"] and p["reference"]
                             and p["residue_destination"] and timestamp(p["valid_until"]) > cutoff
                             and (p["method"], p["basis"]) == (buyer["method"], buyer["basis"]))
            residuals[key+"_eligibility"] = float(not qualified)
        if tonnes>TOL:
            allocations.append({"option":key,"input_t":round(tonnes,6),"output_t":round(out,6),"trips":int(round(ntrips))})
    for lot,qty in used.items():
        residuals["stock_"+lot+"_t"] = max(0.0, qty-d["lots"][lot]["available_t"])
    residuals["required_delivery_t"] = abs(delivered-demand)
    residuals["sorter_input_t"] = max(0.0, processed-min(s["sorter_t"],p["input_capacity_t"]))
    if s["emissions_cap_kg"] is not None:
        residuals["emissions_kg"] = max(0.0, emissions-s["emissions_cap_kg"])
    saving = demand*b["virgin_cost_per_t"]-cost
    buyer_gain = saving-supplier_gain
    residuals["supplier_floor_EGP"] = max(0.0,-supplier_gain)
    residuals["buyer_floor_EGP"] = max(0.0,-buyer_gain)
    return {"allocations":allocations,"virgin_t":round(virgin,6),"delivered_t":round(delivered,6),
            "recovered_output_t":round(delivered-virgin,6),"sort_residue_t":round(processed*(1-p["guaranteed_yield"]),6),
            "cost_EGP":round(cost,6),"net_saving_EGP":round(saving,6),"supplier_gain_EGP":round(supplier_gain,6),
            "buyer_gain_EGP":round(buyer_gain,6),"kgCO2e":round(emissions,6),
            "avoided_kgCO2e_vs_virgin":round(demand*b["virgin_kgco2e_per_t"]-emissions,6),
            "violations":{k:round(v,9) for k,v in residuals.items() if v>TOL}}


def compile_problem(d, s, usable):
    n = len(usable)
    b, p = d["baseline"], d["processor"]
    demand = d["buyer"]["required_output_t"]
    size = 2*n+1
    rows, lows, highs, row_ids = [], [], [], []
    def row(name, coeff, lo=-np.inf, hi=np.inf):
        row_ids.append(name)
        rows.append(coeff)
        lows.append(lo)
        highs.append(hi)
    def vector():
        return np.zeros(size)
    idx = {o["id"]:i for i,o in enumerate(usable)}
    costs = np.array([o["var_cost"] for o in usable]+[o["trip_cost"] for o in usable]+[b["virgin_cost_per_t"]], dtype=float)
    co2 = np.array([o["kgco2e_per_input_t"] for o in usable]+[0]*n+[b["virgin_kgco2e_per_t"]],dtype=float)
    qty = vector()
    qty[-1] = 1
    for o in usable:
        i = idx[o["id"]]
        qty[i] = p["guaranteed_yield"] if o["step"]=="sort" else 1.0
        cap = vector()
        cap[i], cap[n+i] = 1, -o["payload_t"]
        row("prebooked-trip-"+o["id"],cap,hi=0)
    row("demand",qty,demand,demand)
    for lot in sorted({o["lot"] for o in usable}):
        info = d["lots"][lot]
        coeff = vector()
        for i,o in enumerate(usable):
            if o["lot"]==lot:
                coeff[i]=1
        row("lot-"+lot,coeff,hi=info["available_t"])
    coeff = vector()
    coeff[:n] = [int(o["step"]=="sort") for o in usable]
    row("sorter",coeff,hi=min(s["sorter_t"],p["input_capacity_t"]))
    gains = vector()
    gains[:n] = [o["transfer_per_t"]-o["supplier_prep_per_t"] for o in usable]
    row("supplier participation",gains,lo=0)
    row("buyer participation",costs+gains,hi=demand*b["virgin_cost_per_t"])
    if s["emissions_cap_kg"] is not None:
        row("carbon budget",co2,hi=s["emissions_cap_kg"])
    lower = np.zeros(size)
    upper = np.array([d["lots"][o["lot"]]["available_t"] for o in usable]+[1]*n+[demand])
    integrality = np.array([0]*n+[1]*n+[0])
    return lower, upper, integrality, row_ids, rows, lows, highs, costs, co2


def solve(d, s, usable, capture=None):
    n=len(usable)
    lower, upper, integrality, row_ids, rows, lows, highs, costs, co2 = compile_problem(d,s,usable)
    started = perf_counter()
    r = milp(costs,integrality=integrality,bounds=Bounds(lower,upper),
             constraints=LinearConstraint(np.array(rows),lows,highs),options={"mip_rel_gap":0.0,"time_limit":15})
    elapsed = perf_counter()-started
    status = {0:"optimal",1:"feasible" if r.x is not None else "no_solution",2:"infeasible",3:"unbounded",4:"error"}.get(r.status,"error")
    result = {"scenario":s["id"],"fixture_hash":digest(d),"instance_hash":digest([d,s,[o["id"] for o in usable]]),
              "solver":"SciPy milp / bundled HiGHS","scipy_version":scipy.__version__,"native_status":r.message,
              "status":status,"has_incumbent":r.x is not None,"best_bound":getattr(r,"mip_dual_bound",None),
              "relative_gap":getattr(r,"mip_gap",None),"solve_seconds":round(elapsed,6),"row_ids":row_ids}
    if r.x is not None:
        plan=checked_plan(d,s,usable,r.x[:n],r.x[n:2*n],r.x[-1])
        assert not plan["violations"] and abs(plan["cost_EGP"]-r.fun)<TOL
        result["objective_EGP"]=r.fun
        result["plan"]=plan
    if capture is not None:
        ids = ["input-"+o["id"] for o in usable]+["trip-"+o["id"] for o in usable]+["virgin"]
        capture(s, result, ids, usable, lower, upper, integrality, row_ids, rows, lows, highs, costs, co2, r.x)
    return result


def run(data, capture=None):
    gates = {o["id"]:admission(data,o) for o in data["options"]}
    usable = [o for o in data["options"] if gates[o["id"]][0]=="pass"]
    shared = scoped_fixture(data)
    results = [solve(shared,s,usable,capture) for s in data["scenarios"]]
    frozen=results[0]["plan"]
    chosen={item["option"]:item for item in frozen["allocations"]}
    stress=next(s for s in data["scenarios"] if s["id"]=="sorter-disruption")
    replay=checked_plan(data,stress,usable,[chosen.get(o["id"],{}).get("input_t",0) for o in usable],
                        [chosen.get(o["id"],{}).get("trips",0) for o in usable],frozen["virgin_t"])
    return {"data_class":"synthetic","admission":gates,"results":results,
            "fixed_nominal_plan_under_disruption":{"scenario":stress["id"],"violations":replay["violations"]}}

if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--output",type=Path)
    args=parser.parse_args()
    result=run(json.loads((BASE/"textile_fixture.json").read_text()))
    serialized=json.dumps(result,indent=2,allow_nan=False)
    if args.output:
        args.output.write_text(serialized+"\n")
    else:
        print(serialized)
