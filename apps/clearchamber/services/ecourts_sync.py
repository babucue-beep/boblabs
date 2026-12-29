import hmac
import logging
import os
from typing import Any, Dict, List

from fastapi import APIRouter, Header, HTTPException

from .case_diff import canonicalize_snapshot, compute_diff, compute_hash

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/cron", tags=["cron"])


# Adapter hooks — wire to Supabase service_role client and eCourts provider.
def fetch_active_matters_from_supabase() -> List[Dict[str, Any]]:
    raise NotImplementedError("Wire fetch_active_matters_from_supabase to Supabase.")


async def fetch_ecourts_cnr(cnr_number: str) -> Dict[str, Any]:
    raise NotImplementedError(f"Wire fetch_ecourts_cnr adapter for {cnr_number}.")


def update_last_synced(matter_id: str) -> None:
    raise NotImplementedError(f"Wire update_last_synced for {matter_id}.")


def insert_case_diff_event(
    matter: Dict[str, Any],
    changes: Dict[str, Dict[str, Any]],
    severity: str,
    change_type: str,
) -> None:
    raise NotImplementedError(f"Wire insert_case_diff_event for {matter.get('id')}.")


def update_matter_snapshot(
    matter_id: str, new_snap: Dict[str, Any], new_hash: str
) -> None:
    raise NotImplementedError(f"Wire update_matter_snapshot for {matter_id}.")


def dispatch_grouped_eod_digests() -> None:
    raise NotImplementedError("Wire dispatch_grouped_eod_digests with digest_date guard.")


@router.post("/ecourts-sync")
async def run_ecourts_sync(authorization: str = Header(default="")) -> Dict[str, Any]:
    cron_secret = os.environ.get("CRON_SECRET", "").strip()
    if not cron_secret:
        raise HTTPException(status_code=503, detail="CRON_SECRET is not configured")

    expected = f"Bearer {cron_secret}"
    if not hmac.compare_digest(authorization, expected):
        raise HTTPException(status_code=401, detail="Unauthorized")

    matters = fetch_active_matters_from_supabase()
    seeded = 0
    diffs_found = 0
    errors: List[Dict[str, str]] = []

    for matter in matters:
        matter_id = str(matter.get("id", ""))
        cnr = str(matter.get("cnr_number", ""))
        try:
            raw_status = await fetch_ecourts_cnr(cnr)
            new_snap = canonicalize_snapshot(raw_status)
            new_hash = compute_hash(new_snap)

            previous_snap = matter.get("last_snapshot")
            previous_hash = matter.get("last_snapshot_hash")

            # First-sync baseline: store snapshot without firing a false diff event.
            if not previous_snap or not previous_hash:
                update_matter_snapshot(matter_id, new_snap, new_hash)
                seeded += 1
                continue

            if new_hash == previous_hash:
                update_last_synced(matter_id)
                continue

            changes, severity, change_type = compute_diff(previous_snap, new_snap)
            if changes:
                insert_case_diff_event(matter, changes, severity, change_type)
                update_matter_snapshot(matter_id, new_snap, new_hash)
                diffs_found += 1
            else:
                update_last_synced(matter_id)
        except Exception as exc:
            logger.exception("Failed syncing matter %s (%s)", matter_id, cnr)
            errors.append({"matter_id": matter_id, "cnr_number": cnr, "error": str(exc)})

    dispatch_grouped_eod_digests()
    return {
        "checked": len(matters),
        "seeded": seeded,
        "diffs_found": diffs_found,
        "errors": errors,
    }
