import os
import copy
import hashlib
import json
import threading
from collections import OrderedDict
from pathlib import Path
from functools import lru_cache
from ..errors import ModelNotConfigured, ConfigurationError
from ..plugin_loader import load_callable

class ModelRuntime:
    """Provider-neutral model invoker with lazy shared sessions and bounded local result caching."""
    def __init__(self, cache_limit=256):
        self._result_cache = OrderedDict()
        self._cache_lock = threading.RLock()
        self._cache_limit = int(cache_limit)

    def invoke(self, slot, payload, project_root):
        if not slot.get("enabled"):
            raise ModelNotConfigured(f"Model slot {slot.get('component_id')} is disabled; select and pin a model first.")
        model_id=slot.get("model_id") or slot.get("artifact_path")
        if not model_id: raise ModelNotConfigured("Set model_id or artifact_path before enabling this slot.")
        input_mapper=slot.get("input_mapper"); output_mapper=slot.get("output_mapper")
        if not input_mapper or not output_mapper:
            raise ConfigurationError("Both input_mapper and output_mapper are required to preserve the declared data contract.")
        mapped_input=load_callable(input_mapper)(payload,slot)
        provider=slot.get("provider")
        runtime=slot.get("runtime",{})
        cache_key = self._result_cache_key(slot, mapped_input, project_root) if provider == "onnxruntime" and slot.get("custom_parameters", {}).get("cache_outputs", False) else None
        raw = self._cache_get(cache_key) if cache_key else None
        if raw is None:
            if provider in ("huggingface_transformers","huggingface_or_local_transformers"):
                raw=self._transformers(slot,mapped_input)
            elif provider=="sentence_transformers":
                raw=self._sentence_transformers(slot,mapped_input)
            elif provider=="onnxruntime":
                raw=self._onnxruntime(slot,mapped_input,project_root)
            elif provider=="scikit_learn":
                raw=self._scikit_learn(slot,mapped_input)
            elif provider=="huggingface_inference_endpoint":
                raw=self._hf_endpoint(slot,mapped_input)
            elif provider in ("local_ocr","tesseract_ocr"):
                raw=self._tesseract(slot,mapped_input)
            elif provider=="custom_python":
                raw=load_callable(runtime.get("entrypoint"))(mapped_input,slot)
            elif provider in ("local_algorithm","local_training_pipeline","local_ocr"):
                entry=runtime.get("entrypoint")
                if not entry: raise ConfigurationError(f"Provider {provider} requires runtime.entrypoint plugin")
                raw=load_callable(entry)(mapped_input,slot)
            else:
                raise ConfigurationError(f"Unsupported model provider: {provider}")
            if cache_key:
                self._cache_put(cache_key, raw)
        return load_callable(output_mapper)(raw,slot,payload)

    @staticmethod
    def _jsonable(value):
        if hasattr(value, "tolist"):
            return value.tolist()
        if isinstance(value, dict):
            return {str(k): ModelRuntime._jsonable(v) for k, v in value.items()}
        if isinstance(value, (list, tuple)):
            return [ModelRuntime._jsonable(v) for v in value]
        return value

    def _result_cache_key(self, slot, mapped_input, project_root):
        artifact = slot.get("artifact_path")
        expected = slot.get("custom_parameters", {}).get("artifact_sha256")
        if not artifact or not expected:
            return None
        path = Path(artifact)
        if not path.is_absolute():
            path = Path(project_root) / path
        path = path.resolve()
        if not path.is_file():
            return None
        actual = self._sha256_file(str(path), path.stat().st_mtime_ns)
        if actual.lower() != str(expected).lower():
            raise ConfigurationError("ONNX artifact SHA-256 does not match the approved model manifest")
        payload = json.dumps(self._jsonable(mapped_input), sort_keys=True, separators=(",", ":"), ensure_ascii=False)
        return hashlib.sha256((actual + "\0" + payload).encode("utf-8")).hexdigest()

    def _cache_get(self, key):
        if not key:
            return None
        with self._cache_lock:
            value = self._result_cache.get(key)
            if value is None:
                return None
            self._result_cache.move_to_end(key)
            return copy.deepcopy(value)

    def _cache_put(self, key, value):
        if not key:
            return
        with self._cache_lock:
            self._result_cache[key] = copy.deepcopy(value)
            self._result_cache.move_to_end(key)
            while len(self._result_cache) > self._cache_limit:
                self._result_cache.popitem(last=False)


    @staticmethod
    @lru_cache(maxsize=8)
    def _cached_onnx_session(path, mtime_ns, providers, intra_threads, inter_threads, graph_level):
        try:
            import onnxruntime as ort
        except ImportError as exc:
            raise RuntimeError("Install requirements-ai.txt to use the ONNX Runtime provider") from exc
        options = ort.SessionOptions()
        options.intra_op_num_threads = int(intra_threads)
        options.inter_op_num_threads = int(inter_threads)
        options.graph_optimization_level = getattr(ort.GraphOptimizationLevel, graph_level, ort.GraphOptimizationLevel.ORT_ENABLE_ALL)
        return ort.InferenceSession(path, sess_options=options, providers=list(providers))

    @staticmethod
    @lru_cache(maxsize=8)
    def _sha256_file(path, mtime_ns):
        digest = hashlib.sha256()
        with open(path, "rb") as stream:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
        return digest.hexdigest()

    def _onnxruntime(self, slot, payload, project_root):
        import numpy as np
        artifact = slot.get("artifact_path")
        if not artifact:
            raise ConfigurationError("onnxruntime provider requires a local artifact_path")
        path = Path(artifact)
        if not path.is_absolute():
            path = Path(project_root) / path
        path = path.resolve()
        if not path.is_file() or path.suffix.lower() != ".onnx":
            raise ConfigurationError("ONNX artifact must exist locally and use the .onnx extension")
        expected_hash = slot.get("custom_parameters", {}).get("artifact_sha256")
        if not expected_hash:
            raise ConfigurationError("ONNX artifact must be pinned with custom_parameters.artifact_sha256")
        actual_hash = self._sha256_file(str(path), path.stat().st_mtime_ns)
        if actual_hash.lower() != str(expected_hash).lower():
            raise ConfigurationError("ONNX artifact SHA-256 does not match the approved model manifest")
        rt = slot.get("runtime", {})
        if rt.get("allow_download", False) or not rt.get("local_files_only", True):
            raise ConfigurationError("ONNX Runtime provider is local-only; downloads are not supported")
        providers = tuple(rt.get("execution_providers", ["CPUExecutionProvider"]))
        session = self._cached_onnx_session(
            str(path), path.stat().st_mtime_ns, providers,
            int(rt.get("intra_op_num_threads", 2)),
            int(rt.get("inter_op_num_threads", 1)),
            str(rt.get("graph_optimization_level", "ORT_ENABLE_ALL")),
        )
        if not isinstance(payload, dict):
            raise ConfigurationError("ONNX input mapper must return a dictionary keyed by model input name")
        inputs = {name: np.asarray(value) for name, value in payload.items()}
        required = {x.name for x in session.get_inputs()}
        if set(inputs) != required:
            raise ConfigurationError(f"ONNX input names mismatch; expected {sorted(required)}, received {sorted(inputs)}")
        names = [x.name for x in session.get_outputs()]
        values = session.run(names, inputs)
        return {name: value.tolist() if hasattr(value, "tolist") else value for name, value in zip(names, values)}

    def _transformers(self,slot,payload):
        try: from transformers import pipeline
        except ImportError as exc: raise RuntimeError("Install requirements-ai.txt to use Transformers") from exc
        rt=slot.get("runtime",{})
        model=slot.get("model_id") or slot.get("artifact_path")
        local_only=bool(rt.get("local_files_only",True)) and not bool(rt.get("allow_download",False))
        device_cfg=rt.get("device","cpu")
        device=-1 if device_cfg in ("cpu","auto",None) else (int(device_cfg.split(":")[-1]) if isinstance(device_cfg,str) and device_cfg.startswith("cuda:") else int(device_cfg))
        task=rt.get("pipeline_task") or slot.get("task")
        pipe=pipeline(task=task,model=model,revision=slot.get("revision"),device=device,trust_remote_code=bool(rt.get("trust_remote_code",False)),local_files_only=local_only)
        kwargs=slot.get("custom_parameters",{}).get("pipeline_kwargs",{})
        return pipe(payload,**kwargs)

    def _sentence_transformers(self,slot,payload):
        try: from sentence_transformers import SentenceTransformer
        except ImportError as exc: raise RuntimeError("Install requirements-ai.txt to use sentence-transformers") from exc
        rt=slot.get("runtime",{})
        artifact=slot.get("artifact_path")
        if not rt.get('allow_download',False) and (not artifact or not Path(artifact).exists()):
            raise ConfigurationError('Local-only sentence-transformers mode requires artifact_path to an existing model directory.')
        model=SentenceTransformer(artifact or slot.get("model_id"),device=rt.get("device","cpu"))
        return model.encode(payload,normalize_embeddings=True,convert_to_numpy=True).tolist()

    def _scikit_learn(self,slot,payload):
        try: import joblib
        except ImportError as exc: raise RuntimeError('Install requirements-ai.txt to use scikit-learn artifacts') from exc
        artifact=slot.get('artifact_path')
        if not artifact or not Path(artifact).exists(): raise ConfigurationError('scikit_learn provider requires an existing local artifact_path')
        estimator=joblib.load(artifact)
        operation=slot.get('custom_parameters',{}).get('operation','predict')
        if operation not in ('predict','predict_proba','decision_function'): raise ConfigurationError(f'Unsupported sklearn operation: {operation}')
        return getattr(estimator,operation)(payload)

    def _tesseract(self,slot,payload):
        try:
            import pytesseract
            from PIL import Image
        except ImportError as exc: raise RuntimeError("Install requirements-ai.txt and the Tesseract binary/language data") from exc
        if isinstance(payload,dict) and payload.get('image_path'):
            image=Image.open(payload['image_path'])
        elif isinstance(payload,str):
            image=Image.open(payload)
        else:
            raise ConfigurationError("Tesseract input mapper must provide an image_path or a PIL-compatible image")
        lang=slot.get('custom_parameters',{}).get('language','eng')
        return pytesseract.image_to_data(image,lang=lang,output_type=pytesseract.Output.DICT,config=slot.get('custom_parameters',{}).get('tesseract_config',''))

    def _hf_endpoint(self,slot,payload):
        rt=slot.get("runtime",{})
        if not rt.get("allow_external_calls",False): raise ConfigurationError("External model calls are disabled. Explicitly enable this provider in the slot and runtime policy.")
        try: from huggingface_hub import InferenceClient
        except ImportError as exc: raise RuntimeError("Install requirements-ai.txt to use Hugging Face InferenceClient") from exc
        token=os.environ.get(rt.get("token_env","HF_TOKEN"))
        if not token: raise ConfigurationError(f"Missing environment variable {rt.get('token_env','HF_TOKEN')}")
        client=InferenceClient(model=slot.get("model_id"),token=token)
        task=slot.get("task")
        if task in ("feature_extraction","embedding_pooling"): return client.feature_extraction(payload)
        if task in ("text_classification","text_retrieval"): return client.text_classification(payload)
        if task=="text_generation": return client.text_generation(payload,**slot.get("custom_parameters",{}).get("endpoint_kwargs",{}))
        raise ConfigurationError(f"No endpoint method mapped for task {task}; use a custom provider adapter.")
