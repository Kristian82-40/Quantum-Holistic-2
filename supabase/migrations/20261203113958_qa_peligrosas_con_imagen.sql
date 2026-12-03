-- QA nocturna (scripts/kimiko-qa-nocturna.mjs): ¿alguna de las 9 plantas peligrosas tiene imagen?
-- La QA usa la llave anon, que no ve plantas ocultas (policy plants_public_read), así que no podía
-- comprobarlo. Esta función solo devuelve dos números, nunca filas, slugs ni URLs:
--   encontradas = cuántas de las 9 existen (si no son 9, alguien cambió un slug y la QA debe avisar)
--   con_imagen  = cuántas tienen image_cientifica_url o image_mistica_url (debe ser 0)
-- La lista va fija aquí (igual que PLANTAS_PELIGROSAS en el script): anon no puede preguntar por otras.
-- Deshacer: drop function if exists public.qa_peligrosas_con_imagen();

create or replace function public.qa_peligrosas_con_imagen()
returns table (encontradas integer, con_imagen integer)
language sql
stable
security definer
set search_path = ''
as $$
  select
    count(*)::integer,
    count(*) filter (where p.image_cientifica_url is not null or p.image_mistica_url is not null)::integer
  from public.plants p
  where p.slug in ('beleno-negro', 'hierba-mora', 'tejo', 'aconito', 'cornezuelo-centeno',
                   'cannabis', 'datura', 'datura-metel', 'amanita-muscaria');
$$;

revoke all on function public.qa_peligrosas_con_imagen() from public, anon, authenticated;
grant execute on function public.qa_peligrosas_con_imagen() to anon, service_role;
