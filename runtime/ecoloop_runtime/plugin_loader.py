import importlib
from .errors import HandlerNotConfigured

def load_callable(entrypoint):
    if not entrypoint or ":" not in entrypoint:
        raise HandlerNotConfigured("No Python handler entrypoint configured. Expected package.module:function")
    module_name, attr=entrypoint.split(":",1)
    module=importlib.import_module(module_name)
    fn=getattr(module,attr,None)
    if not callable(fn): raise HandlerNotConfigured(f"Handler is not callable: {entrypoint}")
    return fn
