begin;

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  submission_id uuid not null unique,
  payload_digest text not null,
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 254 and email = lower(email)),
  phone text not null check (phone ~ '^\+?[0-9]{9,15}$'),
  postal_code text check (postal_code ~ '^[0-9]{5}$'),
  municipality text check (char_length(municipality) between 2 and 100),
  property_type text not null check (property_type in ('Piso', 'Ático', 'Dúplex', 'Chalet o adosado', 'Otro')),
  property_size numeric(8,2) not null check (property_size between 10 and 5000),
  bedrooms smallint not null check (bedrooms between 0 and 40),
  estimated_property_value numeric(11,2) check (estimated_property_value between 0 and 100000000),
  property_condition text not null check (property_condition in ('Buen estado', 'Estética anticuada', 'Necesita pequeñas reparaciones', 'Necesita una intervención mayor', 'No estoy seguro')),
  furnished text not null check (furnished in ('Amueblada', 'Parcialmente amueblada', 'Vacía')),
  sale_timeline text not null check (sale_timeline in ('Lo antes posible', 'En 1 a 3 meses', 'En 3 a 6 meses', 'Más adelante', 'Aún no lo sé')),
  already_listed boolean not null,
  comments text check (char_length(comments) <= 1500),
  privacy_accepted boolean not null default true check (privacy_accepted),
  privacy_accepted_at timestamptz not null default now(),
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  check (num_nonnulls(postal_code, municipality) = 1)
);

create index leads_status_created_idx on public.leads (status, created_at desc);

create table public.habita_lead_limits (
  rate_key text primary key check (rate_key ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  attempts integer not null check (attempts between 1 and 5)
);

alter table public.leads enable row level security;
alter table public.habita_lead_limits enable row level security;
revoke all on public.leads, public.habita_lead_limits from public, anon, authenticated;
grant select, insert on public.leads to service_role;
grant select, insert, update on public.habita_lead_limits to service_role;

create function public.submit_habita_lead(p_submission_id uuid, p_rate_key text, p_lead jsonb)
returns table (stored boolean, limited boolean, conflict boolean)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  previous_digest text;
  current_digest text := pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_lead::text, 'UTF8')), 'hex');
  allowed integer;
  submission_time timestamptz := pg_catalog.clock_timestamp();
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_submission_id::text, 0));
  select leads.payload_digest into previous_digest
    from public.leads where submission_id = p_submission_id;

  if found then
    return query select previous_digest = current_digest, false, previous_digest <> current_digest;
    return;
  end if;

  insert into public.habita_lead_limits as limits (rate_key, window_started_at, attempts)
    values (p_rate_key, submission_time, 1)
  on conflict (rate_key) do update set
    window_started_at = case when limits.window_started_at <= submission_time - interval '15 minutes' then submission_time else limits.window_started_at end,
    attempts = case when limits.window_started_at <= submission_time - interval '15 minutes' then 1 else limits.attempts + 1 end
    where limits.window_started_at <= submission_time - interval '15 minutes' or limits.attempts < 5
    returning attempts into allowed;

  if allowed is null then
    return query select false, true, false;
    return;
  end if;

  insert into public.leads (
    submission_id, payload_digest, full_name, email, phone, postal_code, municipality,
    property_type, property_size, bedrooms, estimated_property_value, property_condition,
    furnished, sale_timeline, already_listed, comments
  ) values (
    p_submission_id, current_digest, p_lead->>'full_name', p_lead->>'email', p_lead->>'phone',
    p_lead->>'postal_code', p_lead->>'municipality', p_lead->>'property_type',
    (p_lead->>'property_size')::numeric, (p_lead->>'bedrooms')::smallint,
    (p_lead->>'estimated_property_value')::numeric, p_lead->>'property_condition',
    p_lead->>'furnished', p_lead->>'sale_timeline', (p_lead->>'already_listed')::boolean, p_lead->>'comments'
  );

  return query select true, false, false;
end;
$$;

revoke all on function public.submit_habita_lead(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.submit_habita_lead(uuid, text, jsonb) to service_role;

commit;
