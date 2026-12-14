"""Local synthetic snapshot. All amounts refer to one weekly order."""

import json
from .streets import plan
from ..catalog import ROOT

TYPES = dict(F="مصنع", L="معمل", T="ناقل", P="معالج", W="مخزن", R="تدوير", B="وسيط")
NAMES = "المدار الريادة الميناء النور السهل الشرق الوادي القمة المدى الأفق النخيل الدلتا".split()
SECTORS = ["البوليمرات", "الزجاج", "المعادن", "الورق"]


def snapshot():
    rules = json.loads((ROOT / "demo/city.json").read_text(encoding="utf8"))
    sites, roads = plan(rules)
    entities = []
    for kind, count in rules["counts"].items():
        for i in range(count):
            uid = f"{kind}{i+1:02}"
            slot = len(entities)
            m = (i // 2 if kind == "F" else i) % len(rules["materials"])
            buyer = kind == "F" and i % 2 == 1
            role = ("مستقبل" if buyer else "مورد") if kind == "F" else TYPES[kind]
            fee = dict(F=3900 if buyer else 1800, L=90, T=8, P=400, W=60, R=510, B=100)[
                kind
            ]
            capacity = 16 + i % 5 * 2
            entities.append(
                dict(
                    id=uid,
                    kind=kind,
                    type=TYPES[kind],
                    role=role,
                    name=f"{TYPES[kind]} {NAMES[i%12]} {i+1:02}",
                    sector=SECTORS[m] if kind in "FPR" else TYPES[kind],
                    x=sites[slot][0],
                    z=sites[slot][1],
                    material=rules["materials"][m],
                    capacity=capacity,
                    quantity=(
                        (12 if buyer else capacity - 1) if kind == "F" else capacity
                    ),
                    production=capacity * 6 if kind == "F" else None,
                    purity=98 if buyer else 94 + i % 3,
                    moisture=1 if buyer else 2,
                    gain=4 if kind == "P" else 0,
                    drying=1 if kind == "P" else 0,
                    price=fee + (i % 7) * (1 if kind == "T" else 12),
                    hours=dict(F=0, L=1, T=0.25, P=2, W=1, R=3, B=1)[kind],
                    reliability=99 - i % 6,
                    permit=i != 16,
                    window=[8, 18],
                    emission=dict(F=15, L=3, T=0.12, P=62, W=4, R=80, B=0)[kind],
                    document=f"SIM-{uid}-01",
                    frequency="أسبوعي",
                )
            )
    by_id = {e["id"]: e for e in entities}
    for uid, changes in rules.get("overrides", {}).items():
        entity = by_id[uid]
        if changes.keys() - (
            entity.keys() - {"id", "role", "type", "kind", "document", "x", "z"}
        ):
            raise ValueError(f"Unsupported override for {uid}")
        entity.update(changes)
        if not (
            0 < entity["quantity"] <= entity["capacity"]
            and entity["price"] >= 0
            and 0 <= entity["reliability"] <= 100
            and 0 <= entity["purity"] <= 100
            and 0 <= entity["moisture"] <= 100
            and entity["window"][0] < entity["window"][1]
        ):
            raise ValueError(f"Inconsistent profile for {uid}")
    if by_id[rules["buyer"]]["role"] != "مستقبل":
        raise ValueError("Expected a receiving factory")
    return dict(rules=rules, entities=entities, roads=roads)
