-- 5-dic-2026 · Fotos reales de Wikimedia Commons con autor y licencia (encargo de Kristian).
-- Aditiva: no borra ni cambia nada que exista.
--  1) 4 columnas vacías en plants para el crédito de la foto (las pinta la ficha).
--  2) Tabla interna kimiko_fotos_propuestas: RLS activado, sin políticas y sin permisos para anon/authenticated.
--  3) Función kimiko_aplicar_foto_commons: la llama el worker de Telegram SOLO con el ✅ de Kristian.
--     Cambia la foto y el crédito a la vez y guarda la URL anterior en la propuesta. Solo service_role.

alter table public.plants
  add column if not exists foto_autor text,
  add column if not exists foto_licencia text,
  add column if not exists foto_licencia_url text,
  add column if not exists foto_fuente_url text;

create table if not exists public.kimiko_fotos_propuestas (
  id uuid primary key default gen_random_uuid(),
  plant_id smallint not null references public.plants(id),
  nombre_latino text not null,
  opcion smallint not null check (opcion between 1 and 3),
  archivo text not null,
  url_miniatura text not null check (url_miniatura ~ '^https://(upload|thumb)\.wikimedia\.org/'),
  fuente_url text not null check (fuente_url like 'https://commons.wikimedia.org/%'),
  autor text not null,
  licencia text not null check (licencia ~ '^(CC0|Dominio público|CC BY [0-9]\.[0-9]|CC BY-SA [0-9]\.[0-9])$'),
  licencia_url text,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aprobada', 'rechazada', 'descartada')),
  tg_message_id bigint,
  url_nueva text,
  url_anterior text,
  creada_at timestamptz not null default now(),
  decidida_at timestamptz
);
create index if not exists kimiko_fotos_propuestas_planta_estado on public.kimiko_fotos_propuestas (plant_id, estado);
alter table public.kimiko_fotos_propuestas enable row level security;
revoke all on table public.kimiko_fotos_propuestas from public, anon, authenticated;

create or replace function public.kimiko_aplicar_foto_commons(p_propuesta uuid, p_url text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v public.kimiko_fotos_propuestas;
  v_anterior text;
  v_slug text;
begin
  -- Solo fotos subidas por Kimiko al bucket público, carpeta plantas/commons/.
  if p_url is null or p_url !~ '^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/kimiko/plantas/commons/[a-z0-9-]+\.jpg$' then
    raise exception 'url no válida';
  end if;
  select * into v from public.kimiko_fotos_propuestas where id = p_propuesta for update;
  if not found or v.estado <> 'pendiente' then
    raise exception 'propuesta ya decidida o inexistente';
  end if;
  select image_cientifica_url, slug into v_anterior, v_slug from public.plants where id = v.plant_id for update;
  update public.plants
     set image_cientifica_url = p_url, foto_autor = v.autor, foto_licencia = v.licencia,
         foto_licencia_url = v.licencia_url, foto_fuente_url = v.fuente_url, updated_at = now()
   where id = v.plant_id;
  update public.kimiko_fotos_propuestas
     set estado = 'aprobada', url_nueva = p_url, url_anterior = v_anterior, decidida_at = now()
   where id = p_propuesta;
  update public.kimiko_fotos_propuestas
     set estado = 'descartada', decidida_at = now()
   where plant_id = v.plant_id and estado = 'pendiente';
  return v_slug;
end;
$$;
revoke all on function public.kimiko_aplicar_foto_commons(uuid, text) from public, anon, authenticated;
grant execute on function public.kimiko_aplicar_foto_commons(uuid, text) to service_role;

-- VUELTA ATRÁS (no se ejecuta).
-- Deshacer la foto de una planta (vuelve la anterior y se quita el crédito):
--   update public.plants p set image_cientifica_url = f.url_anterior, foto_autor = null, foto_licencia = null,
--          foto_licencia_url = null, foto_fuente_url = null, updated_at = now()
--     from (select plant_id, url_anterior from public.kimiko_fotos_propuestas
--            where plant_id = <id> and estado = 'aprobada' order by decidida_at desc limit 1) f
--    where p.id = f.plant_id;
-- Quitarlo todo (solo si no hay fotos aplicadas):
--   drop function if exists public.kimiko_aplicar_foto_commons(uuid, text);
--   drop table if exists public.kimiko_fotos_propuestas;
--   alter table public.plants drop column if exists foto_autor, drop column if exists foto_licencia,
--         drop column if exists foto_licencia_url, drop column if exists foto_fuente_url;
