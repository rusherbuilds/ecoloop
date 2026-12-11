from pathlib import Path
import yaml
from .io import read_json, read_yaml
from .graph import execution_plan
from .errors import HandlerNotConfigured, ConfigurationError
from .plugin_loader import load_callable
from .contracts import ContractValidator
from .package_guard import verify_package
from .adapters.model_runtime import ModelRuntime
from .adapters.solver_runtime import SolverRuntime

class WorkflowEngine:
    def __init__(self, root):
        self.root=Path(root).resolve()
        verify_package(self.root)
        self.app_root=self.root.parents[1]
        self.runtime_cfg=read_yaml(self.root/'configs/runtime.yaml')
        self.contracts=ContractValidator(self.root/self.runtime_cfg['contracts_schema'])
        self.model_runtime=ModelRuntime(); self.solver_runtime=SolverRuntime()
        self.handler_registry=read_yaml(self.root/self.runtime_cfg['handler_registry'])
    def workflow_path(self, workflow_id):
        index=read_json(self.root/'workflows/workflow_index.json')
        for item in index['workflows']:
            if item['workflow_id']==workflow_id: return self.root/item['path']
        if workflow_id=='master_graph': return self.root/'workflows/master/master_graph.json'
        raise KeyError(f'Unknown workflow_id: {workflow_id}')
    def load(self, workflow_id): return read_json(self.workflow_path(workflow_id))
    def plan(self, workflow_id):
        wf=self.load(workflow_id); p=execution_plan(wf)
        handler_gaps=[]; model_pending=[]; solver_pending=[]; macro_nodes=[]
        for nid,node in wf['nodes'].items():
            dispatch=node.get('dispatch',{})
            status=dispatch.get('status')
            if status=='domain_handler_required':
                reg=self.handler_registry.get(nid,{})
                if not (reg.get('enabled') and reg.get('entrypoint')):
                    handler_gaps.append(nid)
            elif status=='model_slot_disabled_until_bound':
                slot=read_yaml(self.root/f"configs/models/{nid}.yaml")
                custom=read_yaml(self.root/f"configs/customizations/models/{nid}.yaml")
                input_mapper=custom.get('input_mapping',{}).get('entrypoint') or slot.get('input_mapper')
                output_mapper=custom.get('output_mapping',{}).get('entrypoint') or slot.get('output_mapper')
                if not (slot.get('enabled') and (slot.get('model_id') or slot.get('artifact_path')) and input_mapper and output_mapper):
                    model_pending.append(nid)
            elif status=='solver_adapter_configured_or_plugin_required':
                slot=read_yaml(self.root/f"configs/solvers/{nid}.yaml")
                if not (slot.get('enabled') and (slot.get('status')=='adapter_available' or slot.get('plugin_entrypoint'))):
                    solver_pending.append(nid)
            elif status=='visual_orchestration_only':
                macro_nodes.append(nid)
        ready=(not p['feedback_components'] and not handler_gaps and not model_pending and not solver_pending and not macro_nodes)
        return {'workflow_id':workflow_id,'partition_id':wf.get('partition_id'),'node_count':len(wf['nodes']),'edge_count':len(wf['edges']),'ordered_components':p['ordered_components'],'feedback_components':p['feedback_components'],'is_acyclic':p['is_acyclic'],'execution_ready':ready,'handler_gaps':handler_gaps,'model_slots_pending':model_pending,'solver_slots_pending':solver_pending,'macro_nodes':macro_nodes}
    def run(self, workflow_id, input_payloads, dry_run=True):
        verify_package(self.root)
        wf=self.load(workflow_id); plan=execution_plan(wf)
        trace=[]
        if dry_run:
            for comp in plan['ordered_components']:
                for nid in comp:
                    node=wf['nodes'][nid]; trace.append({'node_id':nid,'name':node['name'],'kind':node['kind'],'status':'planned','handler':node['dispatch']['handler_id']})
            return {'workflow_id':workflow_id,'mode':'dry_run','trace':trace,'feedback_components':plan['feedback_components'],'note':'Dry-run validates routing only; it does not claim business processing or model execution.'}
        if plan['feedback_components']:
            raise ConfigurationError(f"Workflow {workflow_id} contains feedback cycles. Register an explicit loop policy/handler before execution: {plan['feedback_components']}")
        outputs={}; incoming={nid:[] for nid in wf['nodes']}
        for e in wf['edges']: incoming[e['to']].append(e)
        workflow_custom_path=self.root / 'configs' / 'customizations' / wf.get('partition_id','system') / f'{workflow_id}.yaml'
        workflow_custom=read_yaml(workflow_custom_path) if workflow_custom_path.exists() else {}
        for comp in plan['ordered_components']:
            nid=comp[0]; node=wf['nodes'][nid]; kind=node['kind']; dispatch=node['dispatch']
            if kind=='input':
                payload=input_payloads.get(nid)
                if payload is None: raise ConfigurationError(f'Missing input payload for input node {nid}')
                result=payload if isinstance(payload,dict) and all(k in [x['contract'] for x in node['outputs']] for k in payload) else ({node['outputs'][0]['contract']:payload} if len(node['outputs'])==1 else payload)
            else:
                by_contract={}
                for e in incoming[nid]:
                    src=outputs.get(e['from'],{})
                    if e['contract'] in src: by_contract.setdefault(e['contract'],[]).append(src[e['contract']])
                cfg_path=self.root/dispatch['config_ref'] if dispatch.get('config_ref') else None
                cfg=read_yaml(cfg_path) if cfg_path and cfg_path.exists() else {}
                cfg['workflow_customization']=workflow_custom
                if kind in ('model','neural'):
                    slot_id=dispatch['model_slot']
                    slot=read_yaml(self.root/f"configs/models/{slot_id}.yaml")
                    model_custom=read_yaml(self.root/f"configs/customizations/models/{slot_id}.yaml")
                    slot['customization']=model_custom
                    slot['preprocessing']=model_custom.get('preprocessing',slot.get('preprocessing',{}))
                    slot['postprocessing']=model_custom.get('postprocessing',slot.get('postprocessing',{}))
                    slot['thresholds']=model_custom.get('thresholds',slot.get('thresholds',{}))
                    slot['input_mapper']=model_custom.get('input_mapping',{}).get('entrypoint') or slot.get('input_mapper')
                    slot['output_mapper']=model_custom.get('output_mapping',{}).get('entrypoint') or slot.get('output_mapper')
                    inference=model_custom.get('inference',{})
                    slot.setdefault('runtime',{})['batch_size']=inference.get('batch_size',slot['runtime'].get('batch_size',8))
                    slot['runtime']['max_length']=inference.get('max_length',slot['runtime'].get('max_length',512))
                    slot['runtime']['allow_external_calls']=bool(slot['runtime'].get('allow_external_calls',False) and self.runtime_cfg.get('external_model_calls_enabled',False) and workflow_custom.get('allow_external_calls',False))
                    slot['runtime']['allow_download']=bool(slot['runtime'].get('allow_download',False) and self.runtime_cfg.get('model_downloads_enabled',False) and workflow_custom.get('allow_model_downloads',False))
                    # A single input is passed directly; multiple contracts are passed as a typed map.
                    payload=next(iter(by_contract.values()))[0] if len(by_contract)==1 and len(next(iter(by_contract.values())))==1 else by_contract
                    out=self.model_runtime.invoke(slot,payload,self.app_root)
                    result={node['outputs'][0]['contract']:out}
                elif kind=='solver':
                    slot_id=dispatch['solver_slot']
                    slot=read_yaml(self.root/f"configs/solvers/{slot_id}.yaml")
                    solver_custom=read_yaml(self.root/f"configs/customizations/solvers/{slot_id}.yaml")
                    slot['customization']=solver_custom
                    slot.setdefault('parameters',{})['time_limit_seconds']=solver_custom.get('time_limit_seconds',slot['parameters'].get('time_limit_seconds',30))
                    slot['parameters']['relative_gap_limit']=solver_custom.get('relative_gap_limit',slot['parameters'].get('relative_gap_limit',0.01))
                    payload=next(iter(by_contract.values()))[0] if len(by_contract)==1 and len(next(iter(by_contract.values())))==1 else by_contract
                    out=self.solver_runtime.invoke(slot,payload); result={node['outputs'][0]['contract']:out}
                else:
                    reg=self.handler_registry.get(nid,{})
                    entry=reg.get('entrypoint')
                    if not entry or not reg.get('enabled',False): raise HandlerNotConfigured(f"Node {nid} ({node['name']}) has no enabled domain handler. Configure configs/component_handlers.yaml")
                    fn=load_callable(entry); result=fn(node,by_contract,cfg,{'workflow_id':workflow_id,'root':str(self.root)})
            if not isinstance(result,dict): raise ConfigurationError(f'Handler for {nid} must return a dict keyed by output contract')
            expected={x['contract'] for x in node.get('outputs',[])}
            for contract,payload in result.items():
                if contract not in expected: raise ConfigurationError(f'Node {nid} emitted undeclared contract {contract}')
                self.contracts.validate(contract,payload)
            outputs[nid]=result
            trace.append({'node_id':nid,'status':'executed','output_contracts':list(result.keys())})
        return {'workflow_id':workflow_id,'mode':'execute','trace':trace,'outputs':outputs}
