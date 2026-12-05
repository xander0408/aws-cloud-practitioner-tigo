-- Ejecutar una sola vez en Supabase, SQL Editor, New query, Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  name text not null default '',
  company text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  progress jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- security definer evita recursión de RLS al consultar la propia tabla.
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

drop policy if exists "Leer perfil propio o todos si es admin" on public.profiles;
create policy "Leer perfil propio o todos si es admin"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Actualizar perfil propio" on public.profiles;
create policy "Actualizar perfil propio"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Los usuarios no pueden cambiar su propio rol ni su correo.
revoke all on public.profiles from anon;
revoke insert, update, delete on public.profiles from authenticated;
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant update (name, company, progress, updated_at) on public.profiles to authenticated;
grant execute on function public.is_admin() to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, company)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.raw_user_meta_data ->> 'company', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Después de registrarte en la plataforma, conviértete en administrador
-- (reemplaza el correo y ejecuta solo esta línea):
-- update public.profiles set role = 'admin' where email = 'tu-correo@empresa.com';

-- Para que el administrador pueda crear, editar, eliminar, reiniciar progreso
-- y cambiar contraseñas, ejecuta también el archivo admin_rpc.sql.
