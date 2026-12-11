import argparse, json, sys
from pathlib import Path
from .engine import WorkflowEngine
from .io import read_json, write_json

def main():
    parser=argparse.ArgumentParser(prog='ecoloop-workflow',description='ECOLOOP declarative workflow runtime')
    parser.add_argument('--root',default=str(Path(__file__).resolve().parents[2] / 'ecoloop-workflows' / 'ECOLOOP_AI_Workflows_v0.3'),help='Sealed workflow package root')
    sub=parser.add_subparsers(dest='cmd',required=True)
    sub.add_parser('validate')
    sub.add_parser('list')
    p=sub.add_parser('plan'); p.add_argument('workflow_id')
    r=sub.add_parser('run'); r.add_argument('workflow_id'); r.add_argument('--inputs'); r.add_argument('--execute',action='store_true'); r.add_argument('--output')
    args=parser.parse_args(); eng=WorkflowEngine(args.root)
    if args.cmd=='validate':
        idx=read_json(Path(args.root)/'workflows/workflow_index.json')
        checked=0
        for item in idx['workflows']:
            wf=eng.load(item['workflow_id']); plan=eng.plan(item['workflow_id']); checked+=1
            for nid,node in wf['nodes'].items():
                if node.get('contract') and node['contract'] not in eng.contracts.schema['$defs']: raise ValueError(f'Unknown contract {node["contract"]} on {nid}')
        master=read_json(Path(args.root)/'workflows/master/master_graph.json')
        if len(master['nodes'])!=94 or len(master['edges'])!=202: raise ValueError('Master graph count mismatch against source Atlas')
        print(json.dumps({'status':'valid','workflow_count':checked,'node_count':len(master['nodes']),'edge_count':len(master['edges']),'contract_count':len(eng.contracts.schema['$defs'])},indent=2)); return
    if args.cmd=='list':
        idx=read_json(Path(args.root)/'workflows/workflow_index.json'); print(json.dumps(idx,ensure_ascii=False,indent=2)); return
    if args.cmd=='plan': print(json.dumps(eng.plan(args.workflow_id),ensure_ascii=False,indent=2)); return
    if args.cmd=='run':
        inputs=read_json(args.inputs) if args.inputs else {}
        result=eng.run(args.workflow_id,inputs,dry_run=not args.execute)
        if args.output: write_json(args.output,result)
        print(json.dumps(result,ensure_ascii=False,indent=2)); return
if __name__=='__main__': main()
