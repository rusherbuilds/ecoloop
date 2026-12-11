from fastapi import Depends, HTTPException


def mount(app, prefix, user, tx, sites, network, lots):
    @app.get(prefix + "/twins/{site}")
    def twin(site: str, u=Depends(user), c=Depends(tx)):
        s = next((s for s in sites(u, c) if s["id"] == site), None)
        if not s:
            raise HTTPException(404, "Site unavailable")
        if not s["owned"]:
            net = network(u, c)
            es = [e for e in net["edges"] if site in (e["source"], e["target"])]
            ids = {site} | {e[k] for e in es for k in ("source", "target")}
            return dict(
                visibility="Published site profile and authorized external lanes.",
                nodes=[n for n in net["nodes"] if n["id"] in ids],
                edges=es,
            )
        scoped = [v for v in lots(u, c) if v["site"] == site]
        nodes = [dict(id=site, name=s["name"], kind=s["kind"], data=dict(x=0, z=0))]
        edges = []
        if s["data"].get("synthetic"):
            equipment = [
                ("weigh", "Receiving scale", "laboratory", -3, -2),
                ("line", "Production line", "processor", 0, -2),
                ("bay", "Dispatch bay", "warehouse", 3, -2),
            ]
            for k, n, kind, x, z in equipment:
                nodes.append(
                    dict(id=site + "-" + k, name=n, kind=kind, data=dict(x=x, z=z))
                )
            for a, b in [("weigh", "line"), ("line", "bay")]:
                edges.append(
                    dict(source=site + "-" + a, target=site + "-" + b, kind="lineage")
                )
        for i, l in enumerate(scoped):
            k = "lot-" + l["id"]
            nodes.append(
                dict(
                    id=k,
                    name="Lot " + l["id"] + " · " + str(l["available_t"]) + " t",
                    kind="warehouse",
                    data=dict(x=i * 2 - 2, z=3),
                )
            )
            edges.append(dict(source=site, target=k, kind="stock"))
        return dict(
            visibility="Private factory view. Sample equipment is enabled only for registered synthetic sites.",
            nodes=nodes,
            edges=edges,
        )
