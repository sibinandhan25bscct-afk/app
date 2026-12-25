do $$
begin
  create type public.adultpulse_role as enum (
    'Administrator',
    'Trainer',
    'Adult Learner'
  );
exception
  when duplicate_object then null;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null,
  mobile_number text not null,
  role adultpulse_role not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists profiles_email_unique on public.profiles (lower(email));

revoke all on table public.profiles from anon;
grant select, insert, update on table public.profiles to authenticated;

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using ((select auth.uid()) = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.handle_new_adultpulse_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, mobile_number, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'mobile_number', ''),
    coalesce(
      case new.raw_user_meta_data ->> 'role'
        when 'Administrator' then 'Administrator'::adultpulse_role
        when 'Trainer' then 'Trainer'::adultpulse_role
        when 'Adult Learner' then 'Adult Learner'::adultpulse_role
        else 'Adult Learner'::adultpulse_role
      end,
      'Adult Learner'::adultpulse_role
    )
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name,
    mobile_number = excluded.mobile_number,
    role = excluded.role,
    updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_adultpulse on auth.users;
create trigger on_auth_user_created_adultpulse
  after insert on auth.users
  for each row execute procedure public.handle_new_adultpulse_user();
