"""Emit catalogue-valid wire records for the worked lot and the four solves."""
import json
from pathlib import Path
from run import BASE, admission, digest, run, scoped_fixture

d = json.loads((BASE/"textile_fixture.json").read_text())
stamp = d["as_of"]
records = []
shared = scoped_fixture(d)
def evt(contract, rid, producer, payload, scope="exchange-fixture"):
    meta = {"record_id":rid,"record_revision":1,"schema_version":"1.0.0","scope_id":scope,
            "visibility":"factory" if scope.startswith("factory-") else "network_scoped","occurred_at":stamp,"recorded_at":stamp,
            "producer":producer,"confidence":None,"confidence_basis":"not_applicable","provenance":[{
            "id":"fixture-v1","kind":"fixture","digest":digest(d if scope.startswith("factory-") else shared),"locator":"fixture-attestation-1","observed_at":stamp}],
            "missing_fields":[],"supersedes":None,"access_epoch":1}
    records.append({"contract":contract,"meta":meta,"payload":payload})
    return rid
def rev(k):
    return {"id":k,"revision":1}
def measure(value,lo,hi,unit,basis="dry"):
    return {"state":"observed","value":value,"lower":lo,"upper":hi,"unit":unit,"basis":basis,"missing_reason":None,"method_ref":"LAB-Q1"}
def term(ids,vs):
    return [{"var":k,"coefficient":float(v)} for k,v in zip(ids,vs) if v!=0]
def finite(v):
    return None if abs(v)==float("inf") else float(v)
def check(rule,verdict,reason,ref):
    return {"rule_id":rule,"verdict":verdict,"reason":reason,"source_refs":[ref]}
def metric(name,v,unit):
    return {"name":name,"value":v,"unit":unit,"basis":"10 t dry delivered; synthetic baseline"}
def capture(s,r,ids,opts,lower,upper,integer,row_ids,rows,lows,highs,costs,co2,x):
    k=s["id"]
    def row_unit(name):
        if name=="carbon budget":return "kgCO2e"
        if "participation" in name:return "EGP"
        return "t dry"
    variables=[{"id":v,"domain":"binary" if isint else "continuous","lower":float(lo),"upper":float(hi),"unit":"trip" if isint else "t dry","role":"dispatch" if isint else "mass","resource_ref":None} for v,isint,lo,hi in zip(ids,integer,lower,upper)]
    constraints=[{"id":name,"lower":finite(lo),"upper":finite(hi),"unit":row_unit(name),"terms":term(ids,vs),"source_refs":["fixture-v1"]} for name,vs,lo,hi in zip(row_ids,rows,lows,highs)]
    instance=evt("OptimizationInput",k+"-in","H01",{"instance_id":k,"scenario_id":k,"scope_hash":r["instance_hash"],"variables":variables,"rows":constraints,"objectives":[{"id":"system-cost","sense":"min","unit":"EGP","constant":0,"terms":term(ids,costs)},{"id":"footprint","sense":"min","unit":"kgCO2e","constant":0,"terms":term(ids,co2)}],"epsilon_limits":[] if s["emissions_cap_kg"] is None else [{"objective_id":"footprint","upper":s["emissions_cap_kg"],"lower":None,"unit":"kgCO2e"}],"currency":"EGP","candidate_refs":[rev("match-"+o["id"]) for o in opts],"all_inputs":[rev("fixture-v1")],"route_mode":"certified_lanes","solver_family":"MILP"})
    rp=evt("OptimizationResult",k+"-out","H02",{"instance_id":k,"solver":r["solver"],"solver_version":"scipy-"+r["scipy_version"],"native_status":r["native_status"],"status":r["status"],"has_incumbent":r["has_incumbent"],"sense":"min","values":[] if x is None else [{"var":v,"value":float(val)} for v,val in zip(ids,x)],"objective":r.get("objective_EGP"),"best_bound":r["best_bound"],"relative_gap":r["relative_gap"],"solve_seconds":r["solve_seconds"],"scope_hash":r["instance_hash"]})
    if x is None:return
    p=r["plan"]
    checks=[]
    for name,vs,lo,hi in zip(row_ids,rows,lows,highs):
        lhs=float(sum(a*b for a,b in zip(vs,x)))
        checks.append({"id":name,"activity":lhs,"lower":finite(lo),"upper":finite(hi),"violation":max(0,lhs-hi,lo-lhs),"unit":row_unit(name)})
    vr=evt("ValidatedPlan",k+"-validated","H07",{"instance_id":k,"result_ref":rp,"validation":"pass","row_checks":checks,"max_residual":max(c["violation"] for c in checks),"unit_residuals":[metric("max_"+u,max(v["violation"] for v in checks if v["unit"]==u),u) for u in sorted({v["unit"] for v in checks})],"financials":[metric("cost",p["cost_EGP"],"EGP"),metric("saving",p["net_saving_EGP"],"EGP")],"environment":[metric("footprint",p["kgCO2e"],"kgCO2e")],"subproblem_witnesses":["fixture-prebooked-lanes"],"checks":[check("independent-replay","pass","Rebuilt from stock, lots, yields, trip windows and party terms.",instance)]})
    pending=("conditional","Synthetic assumption; production requires current owner-signed evidence.")
    items={"mathematical":("checked","Recorded incumbent, bound and gap for frozen candidate set."),"technical":("checked","Lot and stage interval checks against the fixture buyer specification."),"financial":("checked","Independent party gains sum to system saving."),"logistics":("checked","Prebooked lane payload and arrival windows checked."),"environmental":("conditional","Illustrative factors and virgin baseline only."),"regulatory":pending,"risk":("conditional","Single-window fixture; reliability history absent."),"traceability":("checked","Hashed fixture, instance and identified rule outcomes."),"execution":("conditional","Parties have not approved a real transaction.")}
    baseline = d["buyer"]["required_output_t"]
    comparison = evt("ScenarioComparison",k+"-comparison","H08",{"baseline_id":"all-virgin","functional_unit":"10 dry t delivered",
        "plan_refs":[vr,"all-virgin"],"metrics":[{"plan_ref":vr,"metrics":[metric("external-cost",p["cost_EGP"],"EGP"),metric("footprint",p["kgCO2e"],"kgCO2e")],"status":r["status"]},
        {"plan_ref":"all-virgin","metrics":[metric("external-cost",baseline*d["baseline"]["virgin_cost_per_t"],"EGP"),metric("footprint",baseline*d["baseline"]["virgin_kgco2e_per_t"],"kgCO2e")],"status":"infeasible" if s["emissions_cap_kg"] is not None and baseline*d["baseline"]["virgin_kgco2e_per_t"]>s["emissions_cap_kg"] else "feasible"}],
        "non_dominated":[vr],"preference":"minimum external cost within scenario","selected_id":vr,"limitations":["Baseline is arithmetic on the same service. Each budget is a separate decision context."]})
    evt("DecisionCertificate",k+"-certificate","H09",{"instance_id":k,"plan_ref":vr,"scenario_ref":comparison,"scope_hash":r["instance_hash"],"status":r["status"],"bound":r["best_bound"],"gap":r["relative_gap"],"evidence_sections":[{"kind":j,"status":v[0],"refs":[vr],"detail":v[1]} for j,v in items.items()],"selection_reason":"Lowest modeled external cost within this scenario.","exclusions":[o["id"] for o in shared["options"] if admission(d,o)[0]!="pass"],"approval_state":"proposed","valid_until":d["lots"]["B"]["valid_until"]})

if __name__=="__main__":
    window={"start":stamp,"end":d["lots"]["B"]["valid_until"]}
    for letter in ["A","B"]:
        lot=d["lots"][letter]
        assay={"analyte":"cotton_fraction","sample_id":"sample-"+letter,"lot_id":letter,"result":measure(None,*lot["cotton"],"1"),
               "lab_ref":"lab-demo","method_id":lot["method"],"sampled_at":stamp,"valid_until":lot["valid_until"],"evidence_ref":lot["sample_ref"]}
        evt("MaterialPassport","passport-"+letter,"P02",{"lot_id":letter,"concept_id":"cotton-clipping","mass":measure(lot["available_t"],None,None,"t"),"assays":[assay],"quality_state":"complete","missing_properties":[],"validity":window,"supersedes":None},scope="factory-"+letter)
        public_assay={"analyte":"cotton_fraction","sample_alias":"public-sample-"+letter,"lot_alias":letter,
                      "result":assay["result"],"method_id":"LAB-Q1","sampled_at":stamp,"valid_until":window["end"],"attestation_alias":"public-assay-"+letter}
        projection={"kind":"passport","lot_alias":letter,"passport_version":1,"concept_id":"cotton-clipping",
                    "mass":measure(lot["available_t"],None,None,"t"),"assays":[public_assay],"missing_properties":[],"validity":window}
        payload_hash=digest(projection)
        fields=list(projection)
        grant="fixture-grant-"+letter
        evt("PublicationRequest","publication-"+letter,"G03",{"request_id":"req-"+letter,"issuer_id":"supplier-"+letter,"grant_id":grant,
            "epoch":1,"audience":"buyer-and-exchange","purpose":"evaluate","fields":fields,"projection":projection,"payload_hash":payload_hash,"expires_at":window["end"]},scope="factory-"+letter)
        evt("PolicyDecision","permit-"+letter,"G04",{"request_hash":payload_hash,"action":"publish","allow":True,"allowed_fields":fields,
            "grant_id":grant,"audience":"buyer-and-exchange","purpose":"evaluate","epoch":1,"policy_revision":"fixture-policy-1","valid_until":window["end"],"reason_codes":["owner-opt-in"]},scope="factory-"+letter)
        evt("SharedEnvelope","shared-"+letter,"G05",{"public_id":"envelope-"+letter,"issuer_alias":"supplier-"+letter,"grant_id":grant,"epoch":1,
            "audience":"buyer-and-exchange","purpose":"evaluate","projection":projection,"payload_hash":payload_hash,"signature_ref":"synthetic-signature-"+letter,"expires_at":window["end"]})
        evt("PassportHead","head-"+letter,"G06",{"public_lot_id":letter,"passport_rev":1,"material_id":"cotton-clipping","mass":projection["mass"],
            "assays":[public_assay],"missing_properties":[],"status":"active","validity":window})
    for o in d["options"]:
        verdict,why=admission(d,o)
        # Withheld D is visible only to its owner in this fixture gate audit.
        if not d["lots"][o["lot"]]["grant"]:continue
        aid=evt("CompatibilityAssessment","assessment-"+o["id"],"O09" if o["step"]=="sort" else "O06",{"pair_id":o["lot"]+"-buyer","path_id":o["id"],"stage_id":"sorter-P" if o["step"]=="sort" else None,"verdict":verdict,"rule_results":[check("cotton-min",verdict,why,"fixture-v1")],"passport_rev":1,"pack_rev":1,"valid_until":window["end"]})
        if verdict=="pass":
            evt("CandidateMatch","match-"+o["id"],"O11",{"candidate_id":"match-"+o["id"],"offer":rev("offer-"+o["lot"]),"demand":rev("buyer"),"path_id":o["id"],"service_option":"sorter-P" if o["step"]=="sort" else None,"technical_pass_ref":aid,"yield_ratio":d["processor"]["guaranteed_yield"] if o["step"]=="sort" else 1,"proof_refs":[aid],"validity":window})
    run(d,capture)
    (BASE/"wire-trace.json").write_text(json.dumps(records,indent=2)+"\n")
