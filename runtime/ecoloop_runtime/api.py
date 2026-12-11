from pathlib import Path
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from .engine import WorkflowEngine

APP_ROOT=Path(__file__).resolve().parents[2]
ROOT=APP_ROOT / "ecoloop-workflows" / "ECOLOOP_AI_Workflows_v0.3"
engine=WorkflowEngine(ROOT)
app=FastAPI(title='ECOLOOP Workflow Runtime',version='0.3.0')
class RunRequest(BaseModel):
    inputs: dict = {}
    execute: bool = False
@app.get('/health')
def health(): return {'status':'ok','runtime':'ecoloop-workflow-runtime','version':'0.3.0'}
@app.get('/api/v1/workflows')
def list_workflows():
    from .io import read_json
    return read_json(ROOT/'workflows/workflow_index.json')
@app.get('/api/v1/workflows/{workflow_id}/plan')
def plan_workflow(workflow_id:str):
    try: return engine.plan(workflow_id)
    except Exception as exc: raise HTTPException(status_code=404,detail=str(exc))
@app.post('/api/v1/workflows/{workflow_id}/run')
def run_workflow(workflow_id:str,request:RunRequest):
    try: return engine.run(workflow_id,request.inputs,dry_run=not request.execute)
    except Exception as exc: raise HTTPException(status_code=400,detail=str(exc))
