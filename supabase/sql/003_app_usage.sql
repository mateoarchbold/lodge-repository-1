-- Nabu: "limit an app" habits connected to a phone (#229)
-- Safe to run more than once.

-- One row per connected habit. The token is the private link the phone
-- calls; all it can do is add minutes to this one habit.
create table if not exists public.app_links (
  token text primary key default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  user_id uuid not null references auth.users(id) on delete cascade,
  habit_id text not null,
  app text not null check (char_length(app) <= 40),
  limit_min int not null default 30,
  tz text not null default 'America/Bogota',
  open_at timestamptz,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, habit_id)
);

-- Seconds per habit per day (the user's own day)
create table if not exists public.app_usage (
  user_id uuid not null,
  habit_id text not null,
  day date not null,
  seconds int not null default 0,
  opens int not null default 0,
  primary key (user_id, habit_id, day),
  foreign key (user_id, habit_id) references public.app_links (user_id, habit_id) on delete cascade
);

alter table public.app_links enable row level security;
alter table public.app_usage enable row level security;
drop policy if exists "app links: own" on public.app_links;
drop policy if exists "app usage: read own" on public.app_usage;
create policy "app links: own" on public.app_links for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "app usage: read own" on public.app_usage for select using (auth.uid() = user_id);

revoke all on public.app_links, public.app_usage from anon, authenticated;
grant select, delete on public.app_links to authenticated;
grant insert (user_id, habit_id, app, limit_min, tz) on public.app_links to authenticated;
grant update (app, limit_min, tz) on public.app_links to authenticated;
grant select on public.app_usage to authenticated;

-- Called by the nabu-usage function when the phone opens or closes the app.
create or replace function public.nabu_app_ping(p_token text, p_event text, p_now timestamptz default now())
returns json language plpgsql security definer set search_path = '' as $$
declare
  l public.app_links%rowtype;
  z text; today date; a timestamptz; b timestamptz; total int;
begin
  select * into l from public.app_links where token = p_token for update;
  if not found then return null; end if;
  select name into z from pg_catalog.pg_timezone_names where name = l.tz;
  z := coalesce(z, 'America/Bogota');
  today := (p_now at time zone z)::date;

  if p_event = 'open' then
    insert into public.app_usage (user_id, habit_id, day, opens) values (l.user_id, l.habit_id, today, 1)
      on conflict (user_id, habit_id, day) do update set opens = public.app_usage.opens + 1;
    update public.app_links set open_at = p_now, last_seen_at = p_now where token = p_token;
  elsif p_event = 'close' then
    -- over 3 hours almost certainly means a "closed" signal was lost: skip it
    if l.open_at is not null and p_now > l.open_at and p_now - l.open_at <= interval '3 hours' then
      a := l.open_at;
      while a < p_now loop -- a session across midnight counts on both days
        b := least(p_now, (((a at time zone z)::date + 1)::timestamp at time zone z));
        insert into public.app_usage (user_id, habit_id, day, seconds)
          values (l.user_id, l.habit_id, (a at time zone z)::date, round(extract(epoch from b - a))::int)
          on conflict (user_id, habit_id, day) do update set seconds = public.app_usage.seconds + excluded.seconds;
        a := b;
      end loop;
    end if;
    update public.app_links set open_at = null, last_seen_at = p_now where token = p_token;
  end if;

  select seconds into total from public.app_usage where user_id = l.user_id and habit_id = l.habit_id and day = today;
  return json_build_object('app', l.app, 'limit', l.limit_min, 'minutes', coalesce(total, 0) / 60);
end $$;
revoke all on function public.nabu_app_ping(text, text, timestamptz) from public, anon, authenticated;
grant execute on function public.nabu_app_ping(text, text, timestamptz) to service_role;
