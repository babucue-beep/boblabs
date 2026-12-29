import hashlib
import json
from datetime import date, datetime
from typing import Any, Dict, Tuple
from zoneinfo import ZoneInfo

IST = ZoneInfo("Asia/Kolkata")

TRACKED_FIELDS = [
    "next_hearing_date",
    "stage",
    "status",
    "court_hall",
    "latest_order_date",
    "latest_order_summary",
]


def _normalize_value(value: Any) -> str | None:
    if value is None:
        return None
    cleaned = str(value).strip()
    return cleaned if cleaned else None


def canonicalize_snapshot(raw: Dict[str, Any]) -> Dict[str, Any]:
    return {field: _normalize_value(raw.get(field)) for field in TRACKED_FIELDS}


def compute_hash(snapshot: Dict[str, Any]) -> str:
    payload = json.dumps(snapshot, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def _infer_change_type(
    changes: Dict[str, Dict[str, Any]], new_snap: Dict[str, Any]
) -> str:
    new_status = (new_snap.get("status") or "").lower()
    if "status" in changes and new_status == "disposed":
        return "disposed"
    if "latest_order_date" in changes or "latest_order_summary" in changes:
        return "order_uploaded"
    if "next_hearing_date" in changes:
        return "hearing_date"
    return "stage"


def compute_diff(
    old_snap: Dict[str, Any], new_snap: Dict[str, Any]
) -> Tuple[Dict[str, Dict[str, Any]], str, str]:
    changes: Dict[str, Dict[str, Any]] = {}
    for field in TRACKED_FIELDS:
        if old_snap.get(field) != new_snap.get(field):
            changes[field] = {
                "old": old_snap.get(field),
                "new": new_snap.get(field),
            }

    severity = "routine"
    new_status = (new_snap.get("status") or "").lower()
    if "latest_order_date" in changes or ("status" in changes and new_status == "disposed"):
        severity = "urgent"
    elif "next_hearing_date" in changes and new_snap.get("next_hearing_date"):
        try:
            today_ist = datetime.now(IST).date()
            days_away = (date.fromisoformat(new_snap["next_hearing_date"]) - today_ist).days
            if days_away <= 2:
                severity = "urgent"
        except ValueError:
            pass

    change_type = _infer_change_type(changes, new_snap)
    return changes, severity, change_type
