-- Mi espacio híbrido automático (2026-12-29)
-- Al confirmarse el correo (enlace mágico de un solo uso) se crea el espacio
-- vacío en lista de espera (pending). Se activa solo canjeando un código de
-- taller con caducidad de 30 días. Sin código: sin fotos ni acompañamiento.
-- La activación es automática (RPC atómica); solo las fotos se revisan a mano.
--
-- IMPORTANTE: esta migración hay que aplicarla en el dashboard de Supabase
-- (SQL Editor) o con la CLI enlazada. No se aplica sola al fusionar el PR.
-- Hasta aplicarla, /mi-espacio degrada a lista de espera con aviso.

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table if not exists public.workshop_codes (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  -- Solo el hash (SHA-256 o HMAC-SHA256 con WORKSHOP_CODE_PEPPER) del código
  -- normalizado. El código en claro nunca se guarda ni va en el repo.
  code_hash text not null unique,
  max_redemptions integer not null default 30 check (max_redemptions > 0),
  redeemed_count integer not null default 0 check (redeemed_count >= 0),
  -- Caducidad de taller: 30 días desde la creación, como máximo.
  expires_at timestamptz not null default (now() + interval '30 days'),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (expires_at <= created_at + interval '30 days' + interval '1 minute')
);

create table if not exists public.spaces (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended')),
  theme text not null default 'claro'
    check (theme in ('romantico', 'joven', 'claro')),
  stage text not null default 'inicio'
    check (stage in ('inicio', 'plantas', 'cocina', 'habitos', 'siguiente')),
  source text not null default 'magic_link',
  workshop_code_id uuid references public.workshop_codes (id) on delete set null,
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.code_redemptions (
  code_id uuid not null references public.workshop_codes (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  redeemed_at timestamptz not null default now(),
  primary key (code_id, user_id)
);

-- Intentos de canje para el límite básico (5 por 15 minutos y persona).
create table if not exists public.code_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  attempted_at timestamptz not null default now()
);
create index if not exists code_attempts_user_time_idx
  on public.code_attempts (user_id, attempted_at desc);

create table if not exists public.space_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists space_notes_user_idx
  on public.space_notes (user_id, created_at desc);

create table if not exists public.space_photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  storage_path text not null unique,
  kind text not null check (kind in ('planta', 'plato', 'perfil')),
  -- pending_review: esperando revisión manual de Kristian antes de aconsejar.
  status text not null default 'pending_review'
    check (status in ('pending_review', 'reviewed')),
  created_at timestamptz not null default now()
);
create index if not exists space_photos_user_idx
  on public.space_photos (user_id, created_at desc);

-- ---------------------------------------------------------------------------
-- RLS: cada persona solo ve lo suyo. Nadie inserta/actualiza spaces ni toca
-- códigos desde la API; eso solo pasa por las RPC SECURITY DEFINER de abajo
-- o por la llave de servicio.
-- ---------------------------------------------------------------------------

alter table public.workshop_codes enable row level security;
alter table public.spaces enable row level security;
alter table public.code_redemptions enable row level security;
alter table public.code_attempts enable row level security;
alter table public.space_notes enable row level security;
alter table public.space_photos enable row level security;

revoke all on table public.workshop_codes from anon, authenticated;
revoke all on table public.code_redemptions from anon, authenticated;
revoke all on table public.code_attempts from anon, authenticated;
revoke all on table public.spaces from anon, authenticated;
grant select on table public.spaces to authenticated;

drop policy if exists "spaces_select_own" on public.spaces;
create policy "spaces_select_own" on public.spaces
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Notas y fotos: solo propias y solo con espacio activo para crear.
revoke all on table public.space_notes from anon, authenticated;
grant select, insert, delete on table public.space_notes to authenticated;
drop policy if exists "space_notes_own" on public.space_notes;
create policy "space_notes_own" on public.space_notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.spaces s
      where s.user_id = (select auth.uid()) and s.status = 'active'
    )
  );

revoke all on table public.space_photos from anon, authenticated;
grant select, insert, delete on table public.space_photos to authenticated;
drop policy if exists "space_photos_own" on public.space_photos;
create policy "space_photos_own" on public.space_photos
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and storage_path like ((select auth.uid())::text || '/%')
    and exists (
      select 1 from public.spaces s
      where s.user_id = (select auth.uid()) and s.status = 'active'
    )
  );

-- ---------------------------------------------------------------------------
-- Alta automática: profiles (rol siempre 'user', se ignora el rol que mande
-- el cliente) + spaces pending. Terapeuta/admin solo a mano en Supabase.
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'user'
  )
  on conflict (id) do nothing;

  insert into public.spaces (user_id, status, source)
  values (new.id, 'pending', 'magic_link')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Espacios pendientes para quien ya tenía cuenta.
insert into public.spaces (user_id, status, source)
select id, 'pending', 'magic_link' from public.profiles
on conflict (user_id) do nothing;

-- ---------------------------------------------------------------------------
-- ensure_my_space: idempotente al entrar (por si el disparador no corrió).
-- ---------------------------------------------------------------------------

create or replace function public.ensure_my_space()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_status text;
begin
  if v_uid is null then
    raise exception 'sin_sesion' using errcode = '42501';
  end if;

  insert into public.profiles (id, email, full_name, role)
  select u.id, u.email, coalesce(u.raw_user_meta_data ->> 'full_name', ''), 'user'
  from auth.users u
  where u.id = v_uid
  on conflict (id) do nothing;

  insert into public.spaces (user_id, status, source)
  values (v_uid, 'pending', 'magic_link')
  on conflict (user_id) do nothing;

  select status into v_status from public.spaces where user_id = v_uid;
  return coalesce(v_status, 'pending');
end;
$$;

revoke execute on function public.ensure_my_space() from public, anon;
grant execute on function public.ensure_my_space() to authenticated;

-- ---------------------------------------------------------------------------
-- redeem_workshop_code: activación automática y atómica.
-- Exige correo confirmado (enlace mágico), código activo, sin caducar
-- (30 días) y con cupo. Error genérico: no dice qué parte falló.
-- ---------------------------------------------------------------------------

create or replace function public.redeem_workshop_code(p_code_hash text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_confirmed timestamptz;
  v_status text;
  v_code public.workshop_codes%rowtype;
  v_attempts integer;
begin
  if v_uid is null then
    raise exception 'codigo_no_valido' using errcode = '42501';
  end if;

  select email_confirmed_at into v_confirmed from auth.users where id = v_uid;
  if v_confirmed is null then
    raise exception 'codigo_no_valido' using errcode = '42501';
  end if;

  perform public.ensure_my_space();

  select status into v_status from public.spaces where user_id = v_uid;
  if v_status = 'active' then
    return 'active';
  end if;
  if v_status = 'suspended' then
    raise exception 'codigo_no_valido' using errcode = '42501';
  end if;

  -- Límite básico de intentos: 5 por 15 minutos.
  select count(*) into v_attempts
  from public.code_attempts
  where user_id = v_uid and attempted_at > now() - interval '15 minutes';
  insert into public.code_attempts (user_id) values (v_uid);
  if v_attempts >= 5 then
    raise exception 'codigo_no_valido' using errcode = '42501';
  end if;

  select * into v_code
  from public.workshop_codes
  where code_hash = p_code_hash
    and active
    and expires_at > now()
    and redeemed_count < max_redemptions
  for update;

  if not found then
    raise exception 'codigo_no_valido' using errcode = '42501';
  end if;

  insert into public.code_redemptions (code_id, user_id)
  values (v_code.id, v_uid)
  on conflict (code_id, user_id) do nothing;

  if found then
    update public.workshop_codes
    set redeemed_count = redeemed_count + 1
    where id = v_code.id;
  end if;

  update public.spaces
  set status = 'active',
      source = 'workshop_code',
      workshop_code_id = v_code.id,
      activated_at = coalesce(activated_at, now()),
      updated_at = now()
  where user_id = v_uid;

  return 'active';
end;
$$;

revoke execute on function public.redeem_workshop_code(text) from public, anon;
grant execute on function public.redeem_workshop_code(text) to authenticated;

-- ---------------------------------------------------------------------------
-- create_workshop_code: solo llave de servicio / dashboard. Caducidad 30 días.
-- El código en claro lo genera scripts/crear-codigo-taller.mjs y se entrega
-- en sala o por correo post-taller; aquí solo entra su hash.
-- ---------------------------------------------------------------------------

create or replace function public.create_workshop_code(
  p_label text,
  p_code_hash text,
  p_max_redemptions integer default 30,
  p_days integer default 30
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  if p_days < 1 or p_days > 30 then
    raise exception 'caducidad_maxima_30_dias';
  end if;
  insert into public.workshop_codes (label, code_hash, max_redemptions, expires_at)
  values (p_label, p_code_hash, p_max_redemptions, now() + make_interval(days => p_days))
  returning id into v_id;
  return v_id;
end;
$$;

revoke execute on function public.create_workshop_code(text, text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.create_workshop_code(text, text, integer, integer)
  to service_role;

-- ---------------------------------------------------------------------------
-- Almacenamiento privado de fotos: bucket no público, carpeta por persona,
-- subida solo con espacio activo. Lectura con URL firmada de corta vida.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('mi-espacio', 'mi-espacio', false)
on conflict (id) do update set public = false;

drop policy if exists "mi_espacio_select_own" on storage.objects;
create policy "mi_espacio_select_own" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'mi-espacio'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "mi_espacio_insert_own_active" on storage.objects;
create policy "mi_espacio_insert_own_active" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'mi-espacio'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.spaces s
      where s.user_id = (select auth.uid()) and s.status = 'active'
    )
  );

drop policy if exists "mi_espacio_delete_own" on storage.objects;
create policy "mi_espacio_delete_own" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'mi-espacio'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
