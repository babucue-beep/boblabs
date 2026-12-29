-- =============================================================================
-- ClearChamber eCourts Tracking, RBAC, RLS & Indexes Migration
-- Tables: firm_members, tracked_matters, case_diff_events, eod_alerts
-- =============================================================================

-- 1. Lookup table mapping authenticated users to their firm and role
create table if not exists public.firm_members (
  id uuid primary key default gen_random_uuid(),
  firm_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'senior_advocate', 'junior', 'clerk')),
  unique (firm_id, user_id)
);

-- 2. Core tracked matters (captured once per firm + CNR)
create table if not exists public.tracked_matters (
  id uuid primary key default gen_random_uuid(),
  firm_id uuid not null,
  cnr_number varchar(16) not null,
  case_title text,
  court_name text,
  next_hearing_date date,
  stage text,
  status text not null default 'active' check (status in ('active', 'disposed', 'paused')),
  last_snapshot jsonb,
  last_snapshot_hash text,
  last_synced_at timestamptz,
  assigned_senior_id uuid,
  assigned_junior_id uuid,
  created_at timestamptz not null default now(),
  unique (firm_id, cnr_number)
);

-- 3. Immutable diff log (audit trail for every court update)
create table if not exists public.case_diff_events (
  id uuid primary key default gen_random_uuid(),
  matter_id uuid not null references public.tracked_matters(id) on delete cascade,
  firm_id uuid not null,
  change_type text not null check (change_type in ('hearing_date', 'stage', 'order_uploaded', 'disposed')),
  changed_fields jsonb not null,
  severity text not null default 'routine' check (severity in ('urgent', 'routine')),
  detected_at timestamptz not null default now()
);

-- 4. EOD digest delivery log (idempotent per firm/recipient/channel/day)
create table if not exists public.eod_alerts (
  id uuid primary key default gen_random_uuid(),
  firm_id uuid not null,
  recipient_user_id uuid not null references auth.users(id) on delete cascade,
  channel text not null check (channel in ('push', 'email', 'whatsapp')),
  digest_date date not null default (now() at time zone 'Asia/Kolkata')::date,
  payload jsonb not null,
  sent_at timestamptz,
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed')),
  unique (firm_id, recipient_user_id, channel, digest_date)
);

-- =============================================================================
-- Security Definer Helper Functions (pinned search_path)
-- =============================================================================

create or replace function public.get_user_firm_ids()
returns setof uuid
language sql
security definer
stable
set search_path = public
as $$
  select firm_id from public.firm_members where user_id = auth.uid();
$$;

create or replace function public.is_firm_senior_or_admin(target_firm_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.firm_members
    where firm_id = target_firm_id
      and user_id = auth.uid()
      and role in ('admin', 'senior_advocate')
  );
$$;

revoke execute on function public.get_user_firm_ids() from public;
grant execute on function public.get_user_firm_ids() to authenticated;

revoke execute on function public.is_firm_senior_or_admin(uuid) from public;
grant execute on function public.is_firm_senior_or_admin(uuid) to authenticated;

-- =============================================================================
-- Row-Level Security (RLS)
-- =============================================================================

alter table public.firm_members enable row level security;
alter table public.tracked_matters enable row level security;
alter table public.case_diff_events enable row level security;
alter table public.eod_alerts enable row level security;

-- firm_members (read-only to roster members; mutations restricted to service_role)
drop policy if exists "Members can view their own firm roster" on public.firm_members;
create policy "Members can view their own firm roster"
  on public.firm_members for select
  using (firm_id in (select public.get_user_firm_ids()));

-- tracked_matters
drop policy if exists "Firm members can view tracked matters" on public.tracked_matters;
create policy "Firm members can view tracked matters"
  on public.tracked_matters for select
  using (firm_id in (select public.get_user_firm_ids()));

drop policy if exists "Firm members can insert tracked matters" on public.tracked_matters;
create policy "Firm members can insert tracked matters"
  on public.tracked_matters for insert
  with check (firm_id in (select public.get_user_firm_ids()));

drop policy if exists "Firm members can update tracked matters" on public.tracked_matters;
create policy "Firm members can update tracked matters"
  on public.tracked_matters for update
  using (firm_id in (select public.get_user_firm_ids()))
  with check (firm_id in (select public.get_user_firm_ids()));

drop policy if exists "Seniors and admins can delete tracked matters" on public.tracked_matters;
create policy "Seniors and admins can delete tracked matters"
  on public.tracked_matters for delete
  using (public.is_firm_senior_or_admin(firm_id));

-- case_diff_events (read-only for firm members; append-only via service_role)
drop policy if exists "Firm members can view case diff events" on public.case_diff_events;
create policy "Firm members can view case diff events"
  on public.case_diff_events for select
  using (firm_id in (select public.get_user_firm_ids()));

-- eod_alerts (users see their own current-firm alerts; seniors/admins see firm alerts)
drop policy if exists "Users can view their own alerts or seniors can view firm alerts" on public.eod_alerts;
create policy "Users can view their own alerts or seniors can view firm alerts"
  on public.eod_alerts for select
  using (
    (recipient_user_id = (select auth.uid()) and firm_id in (select public.get_user_firm_ids()))
    or public.is_firm_senior_or_admin(firm_id)
  );

-- Guard sync columns from direct client tampering (service_role only)
create or replace function public.protect_tracked_matter_sync_fields()
returns trigger
language plpgsql
as $$
begin
  if current_user not in ('service_role', 'postgres') then
    new.last_snapshot := old.last_snapshot;
    new.last_snapshot_hash := old.last_snapshot_hash;
    new.last_synced_at := old.last_synced_at;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_tracked_matter_sync_fields on public.tracked_matters;
create trigger trg_protect_tracked_matter_sync_fields
  before update on public.tracked_matters
  for each row
  execute function public.protect_tracked_matter_sync_fields();

-- =============================================================================
-- Indexes
-- =============================================================================

-- firm_members
create index if not exists idx_firm_members_user_firm_role
  on public.firm_members (user_id, firm_id, role);

-- tracked_matters
create index if not exists idx_tracked_matters_active_sync
  on public.tracked_matters (firm_id, last_synced_at nulls first)
  where status = 'active';

create index if not exists idx_tracked_matters_firm_hearing_date
  on public.tracked_matters (firm_id, next_hearing_date)
  where status = 'active';

create index if not exists idx_tracked_matters_assigned_senior
  on public.tracked_matters (assigned_senior_id)
  where assigned_senior_id is not null;

create index if not exists idx_tracked_matters_assigned_junior
  on public.tracked_matters (assigned_junior_id)
  where assigned_junior_id is not null;

-- case_diff_events
create index if not exists idx_case_diff_events_matter_detected
  on public.case_diff_events (matter_id, detected_at desc);

create index if not exists idx_case_diff_events_firm_severity_detected
  on public.case_diff_events (firm_id, severity, detected_at desc);

create index if not exists idx_case_diff_events_changed_fields_gin
  on public.case_diff_events using gin (changed_fields);

-- eod_alerts
create index if not exists idx_eod_alerts_queued_status
  on public.eod_alerts (firm_id, status)
  where status in ('queued', 'failed');

create index if not exists idx_eod_alerts_recipient_sent
  on public.eod_alerts (recipient_user_id, sent_at desc);

create index if not exists idx_eod_alerts_firm_sent
  on public.eod_alerts (firm_id, sent_at desc);
