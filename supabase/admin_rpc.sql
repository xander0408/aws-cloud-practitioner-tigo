-- Ejecutar en Supabase → SQL Editor → Run.
-- Da al administrador poder crear, editar, eliminar, reiniciar progreso y cambiar contraseñas.

create extension if not exists pgcrypto with schema extensions;

create or replace function public.require_admin()
returns void
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'Solo un administrador puede realizar esta acción';
  end if;
end;
$$;

create or replace function public.admin_create_user(
  p_email text,
  p_password text,
  p_name text,
  p_company text default '',
  p_role text default 'student'
)
returns uuid
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  new_id uuid := gen_random_uuid();
  clean_email text := lower(trim(p_email));
  clean_name text := trim(p_name);
  clean_company text := coalesce(trim(p_company), '');
  clean_role text := coalesce(nullif(trim(p_role), ''), 'student');
begin
  perform public.require_admin();

  if clean_email is null or clean_email = '' or position('@' in clean_email) = 0 then
    raise exception 'Correo inválido';
  end if;
  if clean_name is null or clean_name = '' then
    raise exception 'El nombre es obligatorio';
  end if;
  if p_password is null or char_length(p_password) < 6 then
    raise exception 'La contraseña debe tener al menos 6 caracteres';
  end if;
  if clean_role not in ('student', 'admin') then
    raise exception 'Rol inválido';
  end if;
  if exists (select 1 from auth.users where email = clean_email) then
    raise exception 'Ya existe una cuenta con ese correo';
  end if;

  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  ) values (
    '00000000-0000-0000-0000-000000000000',
    new_id,
    'authenticated',
    'authenticated',
    clean_email,
    crypt(p_password, gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    jsonb_build_object('name', clean_name, 'company', clean_company),
    now(),
    now(),
    '',
    '',
    '',
    ''
  );

  insert into auth.identities (
    id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
  ) values (
    gen_random_uuid(),
    new_id,
    jsonb_build_object('sub', new_id::text, 'email', clean_email, 'email_verified', true),
    'email',
    clean_email,
    now(),
    now(),
    now()
  );

  update public.profiles
  set name = clean_name,
      company = clean_company,
      role = clean_role,
      email = clean_email,
      updated_at = now()
  where id = new_id;

  return new_id;
end;
$$;

create or replace function public.admin_update_user(
  p_id uuid,
  p_name text,
  p_company text default '',
  p_role text default 'student'
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  clean_name text := trim(p_name);
  clean_company text := coalesce(trim(p_company), '');
  clean_role text := coalesce(nullif(trim(p_role), ''), 'student');
  current_role text;
  admin_count int;
begin
  perform public.require_admin();

  if clean_name is null or clean_name = '' then
    raise exception 'El nombre es obligatorio';
  end if;
  if clean_role not in ('student', 'admin') then
    raise exception 'Rol inválido';
  end if;
  if not exists (select 1 from public.profiles where id = p_id) then
    raise exception 'El usuario no existe';
  end if;

  select role into current_role from public.profiles where id = p_id;
  if current_role = 'admin' and clean_role <> 'admin' then
    select count(*) into admin_count from public.profiles where role = 'admin';
    if admin_count <= 1 then
      raise exception 'No puedes quitar el rol al único administrador';
    end if;
    if p_id = auth.uid() then
      raise exception 'No puedes quitarte tu propio rol de administrador';
    end if;
  end if;

  update public.profiles
  set name = clean_name,
      company = clean_company,
      role = clean_role,
      updated_at = now()
  where id = p_id;

  update auth.users
  set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb)
      || jsonb_build_object('name', clean_name, 'company', clean_company),
      updated_at = now()
  where id = p_id;
end;
$$;

create or replace function public.admin_set_password(p_id uuid, p_password text)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  perform public.require_admin();

  if p_password is null or char_length(p_password) < 6 then
    raise exception 'La contraseña debe tener al menos 6 caracteres';
  end if;
  if not exists (select 1 from auth.users where id = p_id) then
    raise exception 'El usuario no existe';
  end if;

  update auth.users
  set encrypted_password = crypt(p_password, gen_salt('bf')),
      updated_at = now()
  where id = p_id;
end;
$$;

create or replace function public.admin_reset_progress(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.require_admin();

  if not exists (select 1 from public.profiles where id = p_id) then
    raise exception 'El usuario no existe';
  end if;

  update public.profiles
  set progress = '{}'::jsonb,
      updated_at = now()
  where id = p_id;
end;
$$;

create or replace function public.admin_delete_user(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  target_role text;
  admin_count int;
begin
  perform public.require_admin();

  if p_id = auth.uid() then
    raise exception 'No puedes eliminar tu propia cuenta desde el panel';
  end if;

  select role into target_role from public.profiles where id = p_id;
  if target_role is null then
    raise exception 'El usuario no existe';
  end if;

  if target_role = 'admin' then
    select count(*) into admin_count from public.profiles where role = 'admin';
    if admin_count <= 1 then
      raise exception 'No puedes eliminar al único administrador';
    end if;
  end if;

  delete from auth.users where id = p_id;
end;
$$;

grant execute on function public.require_admin() to authenticated;
grant execute on function public.admin_create_user(text, text, text, text, text) to authenticated;
grant execute on function public.admin_update_user(uuid, text, text, text) to authenticated;
grant execute on function public.admin_set_password(uuid, text) to authenticated;
grant execute on function public.admin_reset_progress(uuid) to authenticated;
grant execute on function public.admin_delete_user(uuid) to authenticated;
