// kimiko-imagen: genera una imagen con Workers AI (flux-1-schnell, cupo gratis) con la estética de marca
// y la sube al bucket público "kimiko". La usa Kimiko Cloud (GitHub Actions) para las plantas del diccionario
// y cualquier pieza que necesite imagen. Coste 0 €: al agotar el cupo diario Cloudflare devuelve error, no cobra.
//
// Quién puede llamarla (verify_jwt=false, autenticación propia):
//   · Kimiko Cloud con su llave secreta de Supabase (cabecera apikey) — se comprueba contra el endpoint de admin,
//     que solo acepta llaves secretas/de servicio.
//   · pg_cron / SQL interno con la cabecera x-kimiko-secreto (secreto en Vault).
//
// POST { "slug": "manzanilla", "nombre_latino": "Matricaria chamomilla", "escena": "flores blancas…",
//        "tipo": "cientifica" | "mistica" | "libre", "ruta": "opcional/sin-extension" }
// → { ok, url, ruta, modelo }

const MODELO = '@cf/black-forest-labs/flux-1-schnell';
const BUCKET = 'kimiko';

// Estilo fotorrealista (2-dic-2026). Mismo prompt base para los tres tipos.
const PROMPT_FOTO = (latino: string) =>
  `Photorealistic macro photograph of ${latino}, the real botanical species. ` +
  `Single isolated specimen showing its most characteristic parts (leaves, flowers, stems or fruits, as the species has them), ` +
  `centered, sharp focus, true-to-life colors and fine natural detail. ` +
  `Soft natural daylight. Plain soft cream background. ` +
  `Professional editorial botanical photography. Nothing else in frame. No text, no people.`;

const ESTILO: Record<string, (latino: string) => string> = {
  cientifica: PROMPT_FOTO,
  mistica: PROMPT_FOTO,
  libre: PROMPT_FOTO,
};

// Rasgos botánicos visuales por slug (fuente: config/rasgos-plantas.json).
// Se añaden al prompt para que el modelo dibuje con precisión taxonómica.
// verificada:false → la imagen generada no es fiel; kimiko-imagen la bloquea hasta que se revise el rasgo.
// Las plantas sin entrada en este objeto se generan siempre (sin rasgo ni bloqueo).
const RASGOS: Record<string, { detalle: string; verificada: boolean }> = {
  'manzanilla': { verificada: true,  detalle: 'Pinnate feathery leaves with very fine thread-like segments. Flowers with white reflexed ray florets bending backward and a prominent convex yellow disc centre. Branching stems, daisy-like composite flowerhead.' },
  'romero':     { verificada: false, detalle: 'Needle-like leathery leaves, dark glossy green above, whitish-grey beneath, margins rolled under. Small bilabiate flowers in pale blue-violet, clustered in short axillary racemes. Woody branching stems.' },
  'lavanda':    { verificada: true,  detalle: 'Narrow lanceolate grey-green tomentose leaves with entire margins. Tiny violet-blue flowers densely packed in an upright spike on a long slender bare stem. Silver-grey foliage contrasts with purple flower spike.' },
  'menta':      { verificada: true,  detalle: 'Oval to lanceolate leaves with sharply serrated margins, wrinkled dark-green surface, prominent veins, very short petiole. Pale lilac-pink tiny flowers arranged in whorled rings around the square stem at leaf axils.' },
  'hinojo':     { verificada: false, detalle: 'Finely divided feathery leaves with filiform thread-like segments, sheathing base clasping the hollow stem. Bright yellow tiny flowers in large flat compound umbels. Tall robust green stem, anise-scented.' },
};

// Elimina términos de estilo de acuarela que puedan llegar desde otros sitios en el campo "escena".
const RE_ACUARELA = /\b(watercolou?r|acuarela|aquarelle|herbari(um|o)|botanical\s+plate|watercolor\s+plate|19th[- ]century|washes?|translucent|semitraslúcida|sage\s+green|soft\s+gold|muted\s+gold|terracota\s+accent|serene\s+and\s+sacred|glowing\s+light)\b/gi;
const limpiarEscena = (s: string) => s.replace(RE_ACUARELA, '').replace(/\s{2,}/g, ' ').trim();

const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

async function igualSeguro(a: string, b: string) {
  const enc = new TextEncoder();
  const [x, y] = (await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]))
    .map((h) => new Uint8Array(h));
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x[i] ^ y[i];
  return dif === 0;
}

// Llave con la que la función sube a Storage (la secreta "kimiko" si existe, si no la de servicio).
function llaveSecreta(): string {
  try {
    const m = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');
    const v = m.kimiko ?? m.default ?? Object.values(m)[0];
    if (typeof v === 'string' && v) return v;
  } catch { /* se usa la de respaldo */ }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
}

async function autorizado(req: Request): Promise<boolean> {
  // 1. Secreto de cron (x-kimiko-secreto): para pg_cron y Edge Functions internas.
  const secreto = Deno.env.get('KIMIKO_CRON_SECRETO') ?? '';
  const cab = req.headers.get('x-kimiko-secreto') ?? '';
  if (secreto && cab && (await igualSeguro(cab, secreto))) return true;

  // 2. API key externa (x-kimiko-apikey): acepta el secreto KIMIKO_API_KEY
  //    para llamadas desde scripts y herramientas externas. El gateway no acepta
  //    las sb_secret_ de usuario en apikey, por eso se envía en esta cabecera propia.
  const apiKey = Deno.env.get('KIMIKO_API_KEY') ?? '';
  const cabApi = req.headers.get('x-kimiko-apikey') ?? '';
  if (apiKey && cabApi.length >= 20 && (await igualSeguro(cabApi, apiKey))) return true;

  // 3. Llaves JWT legacy (service_role): para compatibilidad si se reactivan.
  const llave = req.headers.get('apikey') ?? (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!llave || llave.length < 20) return false;
  // Solo una llave secreta o de servicio puede leer el endpoint de admin de Auth.
  const r = await fetch(`${Deno.env.get('SUPABASE_URL')}/auth/v1/admin/users?per_page=1`, {
    headers: { apikey: llave, authorization: `Bearer ${llave}` },
  });
  await r.body?.cancel();
  return r.ok;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'usa POST' }, 405);
  if (!(await autorizado(req))) return json({ error: 'no autorizado' }, 401);

  const p = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (p.accion === 'diag') {
    return json({ cf_ai_token: !!Deno.env.get('CF_AI_TOKEN'), cf_account_id: !!Deno.env.get('CF_ACCOUNT_ID') });
  }
  const slug = String(p.slug ?? '').trim();
  const tipo = String(p.tipo ?? 'cientifica');
  const latino = String(p.nombre_latino ?? '').trim().slice(0, 80);
  const escena = String(p.escena ?? '').trim().slice(0, 600);
  if (!/^[a-z0-9-]{2,60}$/.test(slug)) return json({ error: 'slug inválido (a-z, 0-9, guiones)' }, 400);
  if (!ESTILO[tipo]) return json({ error: 'tipo debe ser cientifica, mistica o libre' }, 400);
  if (!latino && !escena) return json({ error: 'falta nombre_latino o escena' }, 400);

  const ruta = String(p.ruta ?? `plantas/${slug}-${tipo}-${Date.now().toString(36)}`);
  if (!/^[a-z0-9/_-]{3,120}$/.test(ruta) || ruta.includes('..')) return json({ error: 'ruta inválida' }, 400);

  const cuenta = Deno.env.get('CF_ACCOUNT_ID') ?? '';
  const token = Deno.env.get('CF_AI_TOKEN') ?? '';
  if (!cuenta || !token) return json({ error: 'faltan CF_ACCOUNT_ID o CF_AI_TOKEN en los secretos de la función' }, 500);

  const escenaLimpia = limpiarEscena(escena);
  const fichaRasgo = RASGOS[slug];
  if (fichaRasgo && !fichaRasgo.verificada) {
    return json({ ok: false, estado: 'revision_pendiente', motivo: 'ficha no verificada' });
  }
  const rasgo = fichaRasgo?.detalle ?? '';
  const prompt = [ESTILO[tipo](latino), rasgo, escenaLimpia].filter(Boolean).join(' ').slice(0, 2048);

  const ai = await fetch(`https://api.cloudflare.com/client/v4/accounts/${cuenta}/ai/run/${MODELO}`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ prompt, steps: 8 }),
  });
  const d = await ai.json().catch(() => ({}));
  if (!ai.ok || d?.success === false || !d?.result?.image) {
    const cupo = JSON.stringify(d?.errors ?? '').includes('3036');
    return json({ error: cupo ? 'cupo diario gratis de Workers AI agotado: reintenta mañana' : `Workers AI ${ai.status}`,
      detalle: JSON.stringify(d?.errors ?? d).slice(0, 300) }, 502);
  }

  const bytes = Uint8Array.from(atob(d.result.image), (c) => c.charCodeAt(0));
  const url = Deno.env.get('SUPABASE_URL');
  const llave = llaveSecreta();
  const sub = await fetch(`${url}/storage/v1/object/${BUCKET}/${ruta}.jpg`, {
    method: 'POST',
    headers: { apikey: llave, authorization: `Bearer ${llave}`, 'content-type': 'image/jpeg', 'x-upsert': 'true' },
    body: bytes,
  });
  if (!sub.ok) return json({ error: `Storage ${sub.status}`, detalle: (await sub.text()).slice(0, 200) }, 502);

  return json({ ok: true, url: `${url}/storage/v1/object/public/${BUCKET}/${ruta}.jpg`, ruta: `${BUCKET}/${ruta}.jpg`, modelo: MODELO });
});
