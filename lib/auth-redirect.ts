// Destinos permitidos tras el enlace mágico: solo rutas relativas conocidas.
// Cualquier otra cosa (URL absoluta, //otro-dominio, rutas no listadas) cae a /mi-espacio.
const ALLOWED = ['/mi-espacio', '/cuenta'] as const;

export function safeNextPath(next: string | null | undefined): string {
  if (!next) return '/mi-espacio';
  const clean = next.trim();
  for (const base of ALLOWED) {
    if (clean === base || clean === `${base}/`) return base;
  }
  return '/mi-espacio';
}
