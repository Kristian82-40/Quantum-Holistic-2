// Fotos REALES de Wikimedia Commons para las fichas (encargo de Kristian, 5-dic-2026).
// Kimiko busca por nombre latino, filtra por licencia y por lo que dicen los metadatos, y propone hasta 3 por planta.
// Nada cambia en la web sin el ✅ de Kristian en Telegram (botones fca/fcr en src/webhook.js).
//
// Qué se comprueba (solo con metadatos de Commons; Kimiko no mira los píxeles):
//  · Licencia: solo CC0, dominio público, CC BY y CC BY-SA (ni NC, ni ND, ni GFDL sola).
//  · Especie: alguna categoría del archivo empieza por el nombre latino exacto (la ponen los editores de Commons).
//  · Foto y no dibujo: solo JPEG (los SVG y casi todos los PNG son dibujos o esquemas) y sin palabras de
//    lámina, dibujo, acuarela, grabado, herbario, escaneo… en el título, la descripción o las categorías.
//  · Texto y marcas de agua: fuera las que están en categorías de marca de agua o «con texto», y las que
//    en el título o la descripción hablan de etiqueta, cartel, logo, sello, envase o producto.
//  · Tamaño: al menos 1000 × 700 px.
// Lo que NO se puede comprobar así: texto o marca de agua pintados en la foto sin que nadie lo haya marcado,
// si se ven a la vez hoja y flor, si el fondo es limpio y si la categoría está bien puesta. Eso lo mira Kristian.

export const UA = 'kimiko-fotos/1.0 (herbolario; fotos con licencia libre)';
const API = 'https://commons.wikimedia.org/w/api.php';
export const MAX_OPCIONES = 3;
// Miniaturas de Commons: upload.wikimedia.org o, desde 2026, thumb.wikimedia.org.
export const HOST_FOTO = /^https:\/\/(upload|thumb)\.wikimedia\.org\//;

// Las 9 plantas del encargo del 5-dic.
export const LATINOS_ENCARGO = [
  'Peumus boldus', 'Thymus vulgaris', 'Eleutherococcus senticosus', 'Rubus idaeus', 'Tilia cordata',
  'Verbena officinalis', 'Ilex paraguariensis', 'Matricaria chamomilla', 'Zingiber officinale',
];

const sinHtml = (s = '') => String(s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

// Licencia libre aceptada → nombre corto para la ficha, o null si no vale.
export function licenciaLibre(meta = {}) {
  const codigo = String(meta.License?.value ?? '').toLowerCase();
  const corto = sinHtml(meta.LicenseShortName?.value ?? '');
  const todo = `${codigo} ${corto}`.toLowerCase();
  if (/\b(nc|nd)\b|non-?commercial|no-?deriv|fair use|copyrighted/.test(todo)) return null;
  if (/^cc0\b/.test(codigo) || /^cc0\b/i.test(corto)) return 'CC0';
  if (/^pd\b/.test(codigo) || /^public domain$/i.test(corto)) return 'Dominio público';
  const m = codigo.match(/^cc-by(-sa)?-(\d\.\d)\b/);
  if (m) return `CC BY${m[1] ? '-SA' : ''} ${m[2]}`;
  return null;
}

// Palabras que delatan dibujo, lámina, herbario, montaje o producto (es, en, de, fr).
const NO_FOTO = /illustrat|drawing|drawn|dibujo|zeichnung|dessin|botanical art|painting|pintura|gem[äa]lde|watercolou?r|acuarela|aquarell|lithograph|litograf|engraving|grabado|kupferstich|woodcut|holzschnitt|\bplate\b|\btafel\b|l[áa]mina|k[öo]hler|thom[ée]|sturm|flora von|herbari|herbier|specimen|espécimen|\bscan|diagram|esquema|\bmap\b|mapa|stamp|sello|briefmarke|logo|icon|clipart|cartoon|render|microscop|micrograph|pollen|cross.?section|\bcells?\b|collage|montage|comparison|vergleich/i;
// La planta tiene que ser lo principal: fuera paisajes, campos, vistas y calles.
const PAISAJE = /landscape|paisaje|landschaft|paysage|panoram|ausblick|aussicht|view (from|of)|vista de|\bfield\b|\bfeld\b|campo de|meadow|wiese|prairie|poppy|coquelicot|amapola|mohn|avenue|allee|street|stra(ss|ß)e|\bcalle\b|forest|wald\b|bosque|national ?park|baumkronenpfad/i;
const TEXTO_O_MARCA = /watermark|marca de agua|wasserzeichen|with text|text in image|con texto|\blabel|etiqueta|poster|cartel|signage|\bsign\b|letrero|package|packaging|envase|product|producto|tea ?bag|bolsita|honey|honig|\\bmiel\\b|\\bjar\\b|bottle|botella|flasche|supermarket|market stall|mercado|advert|anuncio|book cover|\bpage\b/i;
// Lo que se prefiere: planta viva con flor u hoja. Penaliza lo seco, el fruto suelto, la raíz, el plato.
const FLOR = /flower|flor|bl[üu]te|fleur|inflorescen|bloom|flowering|en flor/i;
const HOJA = /lea(f|ves)|hoja|blatt|bl[äa]tter|feuille|foliage|habit/i;
const PEOR = /dried|seco|secad|getrocknet|fruit|fruto|frucht|berr(y|ies)|rhizom|root|ra[íi]z|wurzel|bark|corteza|seed|semilla|food|dish|plato|cooked|tea\b|infusi|drink|bebida|slice|powder|polvo|cup|taza|mate (gourd|cup)|bombilla/i;

// Puntúa un archivo de Commons para una especie. Devuelve null si se descarta (con el motivo en .motivo de quien llama).
export function evaluar(pagina, latino) {
  const ii = pagina?.imageinfo?.[0];
  if (!ii) return { ok: false, motivo: 'sin datos de imagen' };
  const meta = ii.extmetadata ?? {};
  const titulo = String(pagina.title ?? '');
  const categorias = String(meta.Categories?.value ?? '').split('|').map((c) => c.trim()).filter(Boolean);
  const descripcion = sinHtml(meta.ImageDescription?.value ?? '').slice(0, 600);
  const texto = `${titulo} ${descripcion} ${categorias.join(' ')}`;
  const lat = latino.toLowerCase();

  if (ii.mime !== 'image/jpeg') return { ok: false, motivo: 'no es JPEG (dibujo o esquema probable)' };
  if ((ii.width ?? 0) < 1000 || (ii.height ?? 0) < 700) return { ok: false, motivo: 'pequeña' };
  const licencia = licenciaLibre(meta);
  if (!licencia) return { ok: false, motivo: 'licencia no aceptada' };
  if (!categorias.some((c) => { const x = c.toLowerCase(); return x === lat || (x.startsWith(lat) && !/[a-z]/.test(x[lat.length])); })) {
    return { ok: false, motivo: 'especie no identificada en las categorías' };
  }
  if (NO_FOTO.test(texto)) return { ok: false, motivo: 'dibujo, lámina, herbario o montaje' };
  if (TEXTO_O_MARCA.test(texto)) return { ok: false, motivo: 'texto, marca de agua o producto' };
  if (PAISAJE.test(texto)) return { ok: false, motivo: 'paisaje: la planta no es lo principal' };
  if (!`${titulo} ${descripcion}`.toLowerCase().includes(lat)) return { ok: false, motivo: 'el título y la descripción no nombran la especie' };
  const autor = sinHtml(meta.Artist?.value ?? meta.Credit?.value ?? '').slice(0, 160);
  if (!autor) return { ok: false, motivo: 'sin autor' };
  if (!HOST_FOTO.test(ii.thumburl ?? '') || !ii.descriptionurl?.startsWith('https://commons.wikimedia.org/')) {
    return { ok: false, motivo: 'URL inesperada' };
  }

  const cats = categorias.join(' ');
  let puntos = 0;
  if (/featured pictures/i.test(cats)) puntos += 3;
  if (/quality images/i.test(cats)) puntos += 2;
  if (/valued images/i.test(cats)) puntos += 1;
  if (FLOR.test(texto)) puntos += 2;
  if (HOJA.test(texto)) puntos += 1;
  if (PEOR.test(texto)) puntos -= 3;
  puntos += Math.min(2, Math.floor((ii.width * ii.height) / 4e6));
  // Por debajo de 0 (solo fruto, raíz, seco, plato…) no se propone: mejor menos opciones que rellenar.
  if (puntos < 0) return { ok: false, motivo: 'solo fruto, raíz, seco o preparado' };
  const licenciaUrl = String(meta.LicenseUrl?.value ?? '');
  return {
    ok: true, puntos,
    opcion: {
      archivo: titulo, url_miniatura: ii.thumburl, fuente_url: ii.descriptionurl, autor, licencia,
      licencia_url: licenciaUrl.startsWith('https://') ? licenciaUrl : licenciaUrl.startsWith('http://') ? licenciaUrl.replace('http://', 'https://') : null,
    },
  };
}

// Busca en Commons y devuelve { opciones (máx. 3, mejor primero), vistas, descartes: { motivo: n } }.
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// Commons limita a los bots (429): una petición cada `pausa` ms y, si frena, se espera lo que diga Retry-After (máx. 30 s).
async function pedirCommons(url, { fetchImpl, pausa, intentos = 3 }) {
  for (let i = 0; ; i++) {
    if (pausa) await dormir(pausa);
    const r = await fetchImpl(url, { headers: { 'user-agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
    if (r.status !== 429 || i >= intentos - 1) return r;
    await dormir(Math.min(30, Number(r.headers?.get?.('retry-after')) || 10) * 1000);
  }
}

export async function buscarFotos(latino, { fetchImpl = fetch, limite = 50, tandas = 2, pausa = 1500 } = {}) {
  const buenas = []; const descartes = {}; let vistas = 0; let offset = 0;
  for (let t = 0; t < tandas && offset !== null; t++) {
    const q = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', generator: 'search', gsrnamespace: '6', gsrlimit: String(limite), gsroffset: String(offset),
      gsrsearch: `"${latino}" filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1280',
      iiextmetadatafilter: 'License|LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription|Categories',
    });
    const r = await pedirCommons(`${API}?${q}`, { fetchImpl, pausa });
    if (!r.ok) throw new Error(`Commons ${r.status}`);
    const d = await r.json();
    const paginas = d?.query?.pages ?? [];
    vistas += paginas.length;
    for (const p of paginas) {
      const e = evaluar(p, latino);
      if (e.ok) buenas.push(e); else descartes[e.motivo] = (descartes[e.motivo] ?? 0) + 1;
    }
    offset = d?.continue?.gsroffset ?? null;
  }
  buenas.sort((a, b) => b.puntos - a.puntos);
  // Sin repetir autor si hay de dónde elegir (tres fotos de la misma sesión aportan poco).
  const elegidas = []; const autores = new Set();
  for (const b of buenas) if (elegidas.length < MAX_OPCIONES && !autores.has(b.opcion.autor)) { elegidas.push(b); autores.add(b.opcion.autor); }
  for (const b of buenas) if (elegidas.length < MAX_OPCIONES && !elegidas.includes(b)) elegidas.push(b);
  return { opciones: elegidas.map((e) => e.opcion), vistas, descartes };
}

export const BOTONES_FOTO = (id) => ({
  inline_keyboard: [[
    { text: '✅ Usar esta', callback_data: `fca:${id}` },
    { text: '✖ No', callback_data: `fcr:${id}` },
  ]],
});

export const pieFoto = (planta, o, n, total) =>
  [`🌿 ${planta.nombre_es} (${planta.nombre_latino}) · opción ${n} de ${total}`, `Autor: ${o.autor}`, `Licencia: ${o.licencia}`, o.fuente_url].join('\n');

// Kimiko propone: por cada nombre latino, hasta 3 fotos a Telegram con ✅ / ✖. No toca plants.
// Si una planta ya tiene propuestas pendientes, no manda más (para no duplicar al repetir).
export async function proponerFotos({ db, token, chatId, latinos = LATINOS_ENCARGO, fetchImpl = fetch, enviarFoto, enviarMensaje }) {
  const informe = [];
  for (const latino of latinos) {
    const plantas = await db.seleccionar('plants', `nombre_latino=eq.${encodeURIComponent(latino)}&select=id,slug,nombre_es,nombre_latino&limit=2`);
    if (plantas.length !== 1) { informe.push({ latino, error: `${plantas.length} plantas con ese nombre latino` }); continue; }
    const planta = plantas[0];
    const pendientes = await db.seleccionar('kimiko_fotos_propuestas', `plant_id=eq.${planta.id}&estado=eq.pendiente&select=id`);
    if (pendientes.length) { informe.push({ latino, slug: planta.slug, omitida: `${pendientes.length} propuestas pendientes` }); continue; }
    let res;
    try { res = await buscarFotos(latino, { fetchImpl }); } catch (e) { informe.push({ latino, slug: planta.slug, error: e.message }); continue; }
    let enviadas = 0;
    for (const [i, o] of res.opciones.entries()) {
      const fila = await db.insertar('kimiko_fotos_propuestas', { plant_id: planta.id, nombre_latino: latino, opcion: i + 1, ...o });
      const tg = await enviarFoto({ token, chatId, fotoUrl: o.url_miniatura, pie: pieFoto(planta, o, i + 1, res.opciones.length), teclado: BOTONES_FOTO(fila.id), fetchImpl });
      if (tg.ok) { enviadas++; await db.actualizar('kimiko_fotos_propuestas', `id=eq.${fila.id}`, { tg_message_id: tg.resultado?.message_id ?? null }); }
      else await db.actualizar('kimiko_fotos_propuestas', `id=eq.${fila.id}`, { estado: 'descartada', decidida_at: new Date().toISOString() });
    }
    if (enviadas < MAX_OPCIONES) {
      const motivos = Object.entries(res.descartes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([m, n]) => `${m} (${n})`).join(', ');
      await enviarMensaje({ token, chatId, texto: `🌿 ${planta.nombre_es} (${latino}): solo ${enviadas} foto${enviadas === 1 ? '' : 's'} que pasa${enviadas === 1 ? '' : 'n'} los filtros, de ${res.vistas} vistas en Commons. No relleno con peores. Descartes: ${motivos || 'ninguno'}.`, fetchImpl });
    }
    informe.push({ latino, slug: planta.slug, enviadas, vistas: res.vistas, descartes: res.descartes });
  }
  return informe;
}
