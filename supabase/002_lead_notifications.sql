begin;

create table public.lead_notifications (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  kind text not null check (kind in ('internal', 'confirmation')),
  status text not null default 'pending' check (status in ('pending', 'sending', 'sent', 'failed', 'review')),
  attempts integer not null default 0 check (attempts between 0 and 5),
  next_attempt_at timestamptz not null default now(),
  sending_at timestamptz,
  sent_at timestamptz,
  last_error text,
  unique (lead_id, kind)
);

create index lead_notifications_queue_idx on public.lead_notifications (next_attempt_at)
  where status in ('pending', 'failed') and attempts < 5;

alter table public.lead_notifications enable row level security;
revoke all on public.lead_notifications from public, anon, authenticated;
grant select, insert, update on public.lead_notifications to service_role;

create function public.enqueue_habita_lead_notifications()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  insert into public.lead_notifications (lead_id, kind)
  values (new.id, 'internal'), (new.id, 'confirmation');
  return new;
end;
$$;

revoke all on function public.enqueue_habita_lead_notifications() from public, anon, authenticated;
grant execute on function public.enqueue_habita_lead_notifications() to service_role;

create trigger habita_lead_notifications_after_insert
  after insert on public.leads
  for each row execute function public.enqueue_habita_lead_notifications();

create function public.claim_habita_lead_notification(p_submission_id uuid)
returns table (notification_id uuid, kind text, attempt integer, lead jsonb)
language plpgsql
security invoker
set search_path = ''
as $$
begin
  -- A stopped worker may have finished the SMTP exchange. Require a review
  -- before sending that message again.
  update public.lead_notifications as n
    set status = 'review', last_error = 'WORKER_INTERRUPTED'
    where n.status = 'sending' and n.sending_at < now() - interval '10 minutes'
      and (p_submission_id is null or exists (
        select 1 from public.leads l where l.id = n.lead_id and l.submission_id = p_submission_id
      ));

  return query
    with candidate as (
      select n.id
      from public.lead_notifications n
      join public.leads l on l.id = n.lead_id
      where n.status in ('pending', 'failed') and n.attempts < 5
        and n.next_attempt_at <= now()
        and (p_submission_id is null or l.submission_id = p_submission_id)
      order by n.next_attempt_at, n.id
      limit 1
      for update of n skip locked
    ), claimed as (
      update public.lead_notifications n
        set status = 'sending', attempts = n.attempts + 1, sending_at = now()
        from candidate c where c.id = n.id
        returning n.id, n.kind, n.attempts, n.lead_id
    )
    select c.id, c.kind, c.attempts, to_jsonb(l) - 'payload_digest'
    from claimed c join public.leads l on l.id = c.lead_id;
end;
$$;

revoke all on function public.claim_habita_lead_notification(uuid) from public, anon, authenticated;
grant execute on function public.claim_habita_lead_notification(uuid) to service_role;

commit;
