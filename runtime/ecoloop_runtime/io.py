from pathlib import Path
import json
import yaml

def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

def read_yaml(path):
    return yaml.safe_load(Path(path).read_text(encoding="utf-8")) or {}

def write_json(path, value):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_text(json.dumps(value, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
