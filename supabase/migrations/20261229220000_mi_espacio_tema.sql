-- Mi espacio: tema elegido por cada persona (lista cerrada de tres).
-- Romántico (flores, letra grande), joven (moderno fantasioso cuidado)
-- y claro (intermedio, directo). Idempotente: sirve tanto si la
-- migración híbrida ya se aplicó como si se aplica después.
-- Hasta aplicarla, el selector guarda la elección en el teléfono.

alter table public.spaces
  add column if not exists theme text not null default 'claro'
  check (theme in ('romantico', 'joven', 'claro'));

-- Cada persona solo cambia su propio tema. spaces sigue sin UPDATE
-- directo desde la API; esto pasa por RPC SECURITY DEFINER.
create or replace function public.set_my_theme(p_theme text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_theme not in ('romantico', 'joven', 'claro') then
    raise exception 'tema no válido';
  end if;
  update public.spaces set theme = p_theme, updated_at = now()
  where user_id = auth.uid();
end;
$$;

revoke all on function public.set_my_theme(text) from public, anon;
grant execute on function public.set_my_theme(text) to authenticated;
