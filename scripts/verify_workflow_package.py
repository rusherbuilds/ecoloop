from pathlib import Path
import sys
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from backend.workflow_package import verify_workflow_package
print(verify_workflow_package())
