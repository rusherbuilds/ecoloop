# Textile exchange replay

An illustrative, one-day Egyptian textile exchange supplies a buyer with 10 dry tonnes at an assumed cotton mass fraction of at least 0.95. All quantities, quotes, transfer prices, assays, yields, emission factors and permissions in the fixture are synthetic. It is a test of the gates, model and checker. The UNIDO case study supplies context for the choice of industry.

## Follow lot B

The supplier has 6 dry tonnes of B, with an assumed lot assay of 0.83–0.86 cotton. Both endpoints fall below the buyer's minimum, so the direct path fails. A qualified sorter accepts B at a minimum of 0.80. The fixture supplies a lot-specific pilot output assay of 0.96–0.98, a buyer-accepted yield guarantee of 0.80 and an identified residual service. H00 can therefore admit the processed route as a planning option. The pretend buyer still requires actual release testing before a real dispatch.

Nominal sorting capacity is 5 input tonnes, giving 4 accepted output tonnes and 1 tonne of residue. A further 1 tonne of B stays at the supplier. Lot A provides the other 6 accepted tonnes. Lot C has no admissible assay and remains on hold. The owner withdrew D, so its details do not enter the simulated network wire trace or model. In the self-contained fixture a local QA audit shows why it was withheld.

| Scenario | Accepted recycled / fallback t | Cost EGP | Footprint kg CO₂e | Solver evidence |
|---|---:|---:|---:|---|
| All-virgin comparison | 0 / 10 | 10,000 | 4,000 | Baseline arithmetic for the same 10 t delivered |
| Minimum cost | 10 / 0 | 1,760 | 830 | Optimal for the enumerated, fixed-lane MILP, relative gap 0 |
| Emissions budget 650 kg | 10 / 0 | 2,000 | 590 | Optimal, gap 0. Consolidated transport replaces A-road |
| Sorter capacity 2.5 input t | 8 / 2 | 3,260 | 1,410 | Optimal after replanning, gap 0 |
| Emissions budget 300 kg | — | — | — | Proven infeasible for this instance. No allocation or decision certificate |

For the nominal plan, road A costs 6 × 80 + 120 = 600 EGP. Sorted B costs 5 × 200 + 160 = 1,160 EGP. Transfer prices net out across parties. The supplier's assumed gain is 615 EGP and the buyer's is 7,625 EGP, giving total incremental value of 8,240 EGP. Sorted B includes a combined processing and residual-service cost in its per-input-ton quote. Every lane is prebooked and has one available run. The buyer's demand is hard and a virgin fallback is explicitly priced.

The example uses synthetic aggregate cradle-to-delivery scenario factors for process, residual handling and lane transport per input tonne and for purchased virgin supply per output tonne. The carbon constraint optionally caps total dispatch emissions. The baseline gives zero credit for avoided disposal; no verified facility factors, carbon credits or tax benefits are implied. The 240 EGP difference between the nominal and carbon-budget plans buys a modeled reduction of 240 kg CO₂e in this example.

The frozen nominal plan violates the reduced sorter capacity by 2.5 input tonnes. A separate rerun can buy 2 tonnes of virgin material to meet demand. The stress test is recorded separately from the reoptimized plan.

## Run

Use Python 3 with NumPy and SciPy 1.9 or later (the first release of the milp interface). See results.json for the exact SciPy version in the recorded run. Install compatible wheels on an on-prem machine, then run from this directory.

    python run.py
    python run.py --output results.local.json
    python contract_trace.py
    python verify.py

The third command regenerates wire-trace.json. The last command uses jsonschema with format-checking support to verify the records, privacy checks, case outputs and cross-references. The trace includes a lot passport, a narrow field projection, matching policy receipt, fictional signature, authorized network head and technical assessment before the model input. The trace includes a full sparse input instance and complete solver result, plus validated plan and evidence certificate for the three feasible cases. Solver wall time varies by run. The fixed-lane example uses no trained AI, live factory network or external routing service.
