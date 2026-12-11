"""Check the fixture, typed wire trace, projection privacy and map inventories."""
from pathlib import Path
import json,sys,zipfile,os
from collections import defaultdict
from jsonschema import Draft202012Validator,FormatChecker,ValidationError
from copy import deepcopy
P=Path(__file__).resolve().parents[1];schema=json.loads((P/'demo/reference/catalogue.schema.json').read_text());v=Draft202012Validator(schema,format_checker=FormatChecker());v.check_schema(schema)
D=schema['$defs'];names={i['properties']['contract']['const'] for i in schema['oneOf']}; arch=json.loads((P/'demo/reference/architecture.json').read_text())
def walk(v):
 if isinstance(v,dict):
  if '$ref' in v: assert v['$ref'].split('/')[-1] in D,v
  for val in v.values():walk(val)
 elif isinstance(v,list):
  for val in v:walk(val)
walk(schema);tr=json.loads((P/'demo/wire-trace.json').read_text())
for ti in tr:v.validate(ti)
assert names=={c['contract'] for c in arch['components'].values()}
assert all(e['contract'] in names for e in arch['edges']);assert all(c['views'] for c in arch['components'].values())
assert len(arch['maps'])==36 and len(names)==82
a=deepcopy(tr[0]);a['payload']['mass']['state']='missing'
try:v.validate(a);raise AssertionError('invalid missing measurement passed')
except ValidationError:pass
a=next(deepcopy(e) for e in tr if e['contract']=='OptimizationResult' and not e['payload']['has_incumbent']);a['payload']['objective']=0
try:v.validate(a);raise AssertionError('no-incumbent objective accepted')
except ValidationError:pass
ref={e['meta']['record_id']:e for e in tr}
for e in tr:
 if e['contract']=='DecisionCertificate':
  assert e['payload']['plan_ref'] in ref and len(e['payload']['evidence_sections'])==9
  assert e['payload']['gap']==0
 if e['contract']=='OptimizationInput':
  assert all(x['id'] in ref for x in e['payload']['candidate_refs'])
  assert all('C-direct' not in x['id'] and 'D-direct' not in x['id'] and 'B-direct' not in x['id'] for x in e['payload']['variables'])
sys.path.insert(0,str(P/'demo'));from run import run,admission,scoped_fixture,digest
d=json.loads((P/'demo/textile_fixture.json').read_text());r=run(d)
assert [x.get('objective_EGP') for x in r['results']]==[1760,2000,3260,None]
assert [x['status'] for x in r['results']]==['optimal','optimal','optimal','infeasible']
assert r['fixed_nominal_plan_under_disruption']['violations']=={'sorter_input_t':2.5}
assert r['admission']['C-direct'][0]=='hold' and r['admission']['D-direct'][0]=='fail' and r['admission']['B-direct'][0]=='fail' and r['admission']['B-sorted'][0]=='pass'
m=deepcopy(d);m['lots']['A']['cotton']=[.94,.98];assert admission(m,m['options'][0])[0]=='hold'
for cond in [('reference',None),('valid_until','2026-12-08T00:00:00Z')]:
 m=deepcopy(d);m['processor'][cond[0]]=cond[1];assert admission(m,m['options'][3])[0]=='hold'
# A withdrawn lot must not affect the network model hash, constraint labels or exclusions.
change=deepcopy(d);change['lots']['D']['available_t']=9999
assert digest(scoped_fixture(change))==digest(scoped_fixture(d))
for record in tr:
 if record['meta']['visibility']=='network_scoped':
  message=json.dumps(record,sort_keys=True)
  assert all(x not in message for x in ['D-direct','lot-D','assay-D-01'])
 if record['contract']=='DecisionCertificate':
  assert ref[record['payload']['scenario_ref']]['contract']=='ScenarioComparison'
 if record['contract']=='SharedEnvelope':
  assert digest(record['payload']['projection'])==record['payload']['payload_hash']
for snap in ref.values():
 if snap['contract']=='ScenarioComparison' and snap['meta']['record_id'].startswith('carbon-budget'):
  assert next(x for x in snap['payload']['metrics'] if x['plan_ref']=='all-virgin')['status']=='infeasible'
print('PASS',len(arch['maps']),'views',len(arch['components']),'nodes',len(arch['edges']),'typed edges',len(names),'contracts',len(tr),'validated wire messages; 4 model instances and 3 certificates.')
