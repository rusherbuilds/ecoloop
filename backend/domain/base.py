from datetime import datetime
from ..storage import digest


class AwaitingInput(ValueError):
    pass


def need(p, k):
    v = p.get(k, [])
    if not v:
        raise AwaitingInput("Required contract: " + k)
    return v[0]


def bound(c, k):
    if k not in c:
        raise AwaitingInput("Required site binding: " + k)
    return c[k]


def ref(v):
    return "r-" + digest(v)[:24]


def rev(k, revision=1):
    return dict(id=k, revision=revision)


def window(c):
    return {"start": c["clock"], "end": c["until"]}


def ts(v):
    value = datetime.fromisoformat(v.replace("Z", "+00:00"))
    if value.tzinfo is None:
        raise ValueError("Timestamp must include a UTC offset")
    return value


def worst(v):
    return "fail" if "fail" in v else "hold" if "hold" in v or not v else "pass"


def measure(value, unit="t", basis="dry", reason=None, method=None):
    return dict(
        state="missing" if reason else "observed",
        value=None if reason else value,
        lower=None,
        upper=None,
        unit=unit,
        basis=basis,
        missing_reason=reason,
        method_ref=method,
    )


def check(rule, verdict, reason, refs):
    return dict(rule_id=rule, verdict=verdict, reason=reason, source_refs=refs)


def active(w, c):
    return ts(w["start"]) <= ts(c["clock"]) < ts(w["end"])


def select_fields(d, keys):
    return {k: d[k] for k in keys}


def verified_envelope(p, c, kind=None):
    e = need(p, "SharedEnvelope")
    import hashlib, hmac

    sig = hmac.new(
        bound(c, "signing_key"),
        digest({k: v for k, v in e.items() if k != "signature_ref"}).encode(),
        hashlib.sha256,
    ).hexdigest()
    if (
        not hmac.compare_digest(e["signature_ref"], sig)
        or e["payload_hash"] != digest(e["projection"])
        or e["epoch"] != c["epoch"]
        or ts(e["expires_at"]) <= ts(c["clock"])
        or e["audience"] != c["audience"]
        or e["purpose"] != c["purpose"]
    ):
        raise AwaitingInput("Envelope signature, scope or expiry invalid")
    if kind and e["projection"]["kind"] != kind:
        raise AwaitingInput("Projection type required: " + kind)
    return e, e["projection"]
