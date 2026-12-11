import importlib.util, unittest
from pathlib import Path
import yaml
from ecoloop_runtime.adapters.solver_runtime import SolverRuntime
from ecoloop_runtime.contracts import ContractValidator
ROOT=Path(__file__).resolve().parents[1]
PKG=ROOT/'ecoloop-workflows'/'ECOLOOP_AI_Workflows_v0.3'
@unittest.skipUnless(importlib.util.find_spec('scipy') and importlib.util.find_spec('numpy'),'SciPy OR dependencies not installed')
class H02SolverTests(unittest.TestCase):
 def test_simple_integer_allocation_and_contract(self):
  slot=yaml.safe_load((PKG/'configs/solvers/H02.yaml').read_text())
  payload={'instance_id':'demo-instance','scenario_id':'demo-scenario','scope_hash':'a'*64,
   'variables':[{'id':'x','domain':'integer','lower':0,'upper':10,'unit':'ton','role':'transfer','resource_ref':None}],
   'rows':[{'id':'min-demand','lower':5,'upper':None,'unit':'ton','terms':[{'var':'x','coefficient':1}],'source_refs':['demo-demand']}],
   'objectives':[{'id':'min-cost','sense':'min','unit':'EGP','constant':0,'terms':[{'var':'x','coefficient':2}]}],
   'epsilon_limits':[],'currency':'EGP','candidate_refs':[{'id':'candidate-1','revision':1}],
   'all_inputs':[{'id':'candidate-1','revision':1}],'route_mode':'certified_lanes','solver_family':'MILP'}
  result=SolverRuntime().invoke(slot,payload)
  ContractValidator(PKG/'schemas/contracts.schema.json').validate('OptimizationResult',result)
  self.assertEqual(result['status'],'optimal')
  self.assertAlmostEqual(result['objective'],10.0)
if __name__=='__main__': unittest.main()
