-- Run this AFTER the initial tables were created successfully.
-- Creates a profile and initial stats row automatically for every new auth user.

alter table public.messages
  add column if not exists channel text not null default 'public_general',
  add column if not exists sender_name text not null default 'لاعب',
  add column if not exists sender_level integer not null default 1,
  add column if not exists sender_prestige bigint not null default 0;

alter table public.messages
  add constraint messages_channel_check
  check (channel in ('public_general', 'public_trade', 'gang'));

create or replace function public.handle_new_shadow_player()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chosen_name text;
begin
  chosen_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), split_part(new.email, '@', 1));
  insert into public.profiles (id, username)
  values (new.id, chosen_name)
  on conflict (id) do nothing;
  insert into public.player_stats (user_id, money, level, experience)
  values (new.id, 1000, 1, 0)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_shadow on auth.users;
create trigger on_auth_user_created_shadow
after insert on auth.users
for each row execute procedure public.handle_new_shadow_player();

-- Permit authenticated players to view profile names.
drop policy if exists "Read profiles" on public.profiles;
create policy "Read profiles" on public.profiles
for select to authenticated using (true);

-- Players can update only their own profile row.
drop policy if exists "Update own profile" on public.profiles;
create policy "Update own profile" on public.profiles
for update to authenticated using (auth.uid() = id)
with check (auth.uid() = id);

-- Public channels can be read by signed-in players. Gang channel authorization
-- must be tightened against gang_members before enabling private gang chat.
drop policy if exists "Read messages" on public.messages;
create policy "Read messages" on public.messages
for select to authenticated
using (channel in ('public_general', 'public_trade'));

drop policy if exists "Send own messages" on public.messages;
create policy "Send own messages" on public.messages
for insert to authenticated
with check (
  auth.uid() = sender_id
  and channel in ('public_general', 'public_trade')
  and length(trim(content)) between 1 and 240
);

-- Realtime publication for live public chat.
do $$
begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null;
when undefined_object then null;
end $$;
