import json
import math
from pathlib import Path
from .errors import ContractValidationError


class ContractValidator:
    def __init__(self, schema_path):
        from jsonschema import Draft202012Validator, FormatChecker

        self.schema = json.loads(Path(schema_path).read_text(encoding="utf-8"))
        self.validator_cls = Draft202012Validator
        Draft202012Validator.check_schema(self.schema)
        from datetime import datetime
        import re
        checker = FormatChecker()

        @checker.checks("date-time", raises=ValueError)
        def datetime_with_offset(value):
            if not isinstance(value,str):
                return True
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:[Zz]|[+-]\d{2}:\d{2})",value):
                return False
            return datetime.fromisoformat(value.upper().replace("Z","+00:00")).tzinfo is not None

        base = Draft202012Validator(self.schema, format_checker=checker)
        self._contracts = {
            name: base.evolve(schema={"$ref": f"#/$defs/{name}"})
            for name in self.schema["$defs"]
        }

    def validate(self, contract_name, payload):
        if contract_name not in self._contracts:
            raise ContractValidationError("Unknown contract " + contract_name)

        def finite(v):
            if isinstance(v, dict):
                return all(finite(x) for x in v.values())
            if isinstance(v, (tuple, list)):
                return all(finite(x) for x in v)
            return not isinstance(v, float) or math.isfinite(v)

        if not finite(payload):
            raise ContractValidationError("Wire numbers must be finite")
        from itertools import islice

        errors = list(islice(self._contracts[contract_name].iter_errors(payload), 5))
        if errors:
            detail = "; ".join(f"{list(e.path)}: {e.message}" for e in errors)
            raise ContractValidationError(
                f"{contract_name} validation failed: {detail}"
            )
        return True
