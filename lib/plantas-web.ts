import { PLANTAS_PELIGROSAS } from '@/lib/plantas-peligrosas';
import { imagenPlanta } from '@/lib/imagen-planta';
import { cleanPostTitle } from '@/lib/posts';

// Datos de la web nueva (diseño 4-dic-2026). Solo lectura en el servidor.

export type Categoria = 'Maestras' | 'Magicas' | 'Sagradas';
export const CAT_LABEL: Record<Categoria, string> = { Maestras: 'Maestras', Magicas: 'Mágicas', Sagradas: 'Sagradas' };

export interface FichaCientifica {
  familia_botanica?: string;
  parte_usada?: string;
  principios_activos?: string[];
  propiedades?: string[];
  indicaciones?: string[];
  contraindicaciones?: string[];
  posologia?: string;
  evidencia?: string;
  fuentes?: { titulo?: string; url?: string }[];
}

export interface FichaMistica {
  simbolismo?: string;
  uso_ceremonial?: string;
}

export interface PlantaWeb {
  id: number;
  grok_id: number | null;
  slug: string;
  nombre_es: string;
  nombre_latino: string | null;
  categoria: Categoria | null;
  imagen: string | null;
  publicada: boolean;
  ficha_verificada: boolean;
  /** Ficha completa: publicada, verificada y no peligrosa. Solo entonces se sirven usos y precauciones. */
  completa: boolean;
}

interface FilaPlanta {
  id: number; grok_id: number | null; slug: string; nombre_es: string; nombre_latino: string | null;
  categoria: Categoria | null; image_cientifica_url: string | null; publicada: boolean; ficha_verificada: boolean;
  ficha_cientifica?: FichaCientifica | null; ficha_mistica?: FichaMistica | null;
}

function cliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return async <T,>(ruta: string): Promise<T[]> => {
    try {
      const res = await fetch(`${url}/rest/v1/${ruta}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: 'no-store' });
      return res.ok ? res.json() : [];
    } catch {
      return [];
    }
  };
}

const CAMPOS = 'id,grok_id,slug,nombre_es,nombre_latino,categoria,image_cientifica_url,publicada,ficha_verificada';

// Una planta sale en el diccionario si tiene foto de la carpeta de Kristian (grok_id) o si ya estaba publicada.
// Las 9 peligrosas no salen nunca.
function aWeb(f: FilaPlanta): PlantaWeb | null {
  if (PLANTAS_PELIGROSAS.has(f.slug)) return null;
  if (f.grok_id == null && !f.publicada) return null;
  return {
    id: f.id, grok_id: f.grok_id, slug: f.slug, nombre_es: f.nombre_es, nombre_latino: f.nombre_latino || null,
    categoria: f.categoria, imagen: imagenPlanta(f.slug, f.image_cientifica_url),
    publicada: f.publicada, ficha_verificada: f.ficha_verificada, completa: f.publicada && f.ficha_verificada,
  };
}

export async function getPlantasWeb(): Promise<PlantaWeb[]> {
  const get = cliente();
  if (!get) return [];
  const filas = await get<FilaPlanta>(`plants?select=${CAMPOS}&order=nombre_es`);
  return filas.map(aWeb).filter((p): p is PlantaWeb => p !== null)
    .sort((a, b) => a.nombre_es.localeCompare(b.nombre_es, 'es'));
}

/** Autor y licencia de una foto de Wikimedia Commons (5-dic-2026). */
export interface CreditoFoto { autor: string; licencia: string; licencia_url: string | null; fuente_url: string | null }
interface FilaCredito { image_cientifica_url: string | null; foto_autor: string | null; foto_licencia: string | null; foto_licencia_url: string | null; foto_fuente_url: string | null }
const httpsOnull = (u: string | null) => (u && u.startsWith('https://') ? u : null);

// Consulta aparte: si las columnas aún no existen (migración sin aplicar), la ficha sale igual, sin crédito.
// Solo se enseña si la foto actual es de Commons (kimiko/plantas/commons/), para no atribuir otra foto por error.
async function getCredito(get: NonNullable<ReturnType<typeof cliente>>, slug: string): Promise<CreditoFoto | null> {
  const [c] = await get<FilaCredito>(`plants?select=image_cientifica_url,foto_autor,foto_licencia,foto_licencia_url,foto_fuente_url&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  if (!c?.foto_autor || !c.foto_licencia || !c.image_cientifica_url?.includes('/kimiko/plantas/commons/')) return null;
  return { autor: c.foto_autor, licencia: c.foto_licencia, licencia_url: httpsOnull(c.foto_licencia_url), fuente_url: httpsOnull(c.foto_fuente_url) };
}

export async function getPlantaWeb(slug: string): Promise<(PlantaWeb & { fc: FichaCientifica | null; fm: FichaMistica | null; credito: CreditoFoto | null }) | null> {
  const get = cliente();
  if (!get) return null;
  const [[f], credito] = await Promise.all([
    get<FilaPlanta>(`plants?select=${CAMPOS},ficha_cientifica,ficha_mistica&slug=eq.${encodeURIComponent(slug)}&limit=1`),
    getCredito(get, slug),
  ]);
  const p = f ? aWeb(f) : null;
  if (!f || !p) return null;
  // Usos, precauciones y tradición solo con la ficha verificada por Kristian.
  return { ...p, fc: p.completa ? f.ficha_cientifica ?? null : null, fm: p.completa ? f.ficha_mistica ?? null : null, credito };
}

export interface PostWeb { id: string; slug: string; title: string; excerpt: string; content: string; category: string | null; created_at: string; image_url: string | null }

// Blog: solo published = true (y status 'published', que es lo que pone Kimiko al publicar).
export async function getPostsWeb(limite = 3, excluir?: string): Promise<PostWeb[]> {
  const get = cliente();
  if (!get) return [];
  const filtro = excluir ? `&slug=neq.${encodeURIComponent(excluir)}` : '';
  const filas = await get<PostWeb>(`blog_posts?select=id,slug,title,excerpt,content,category,created_at,image_url&published=eq.true&status=eq.published${filtro}&order=created_at.desc&limit=${limite}`);
  return filas.map((p) => ({ ...p, title: cleanPostTitle(p.title) }));
}

export async function getPostWeb(slug: string): Promise<PostWeb | null> {
  const get = cliente();
  if (!get) return null;
  const [p] = await get<PostWeb>(`blog_posts?select=id,slug,title,excerpt,content,category,created_at,image_url&published=eq.true&status=eq.published&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  return p ? { ...p, title: cleanPostTitle(p.title) } : null;
}

const sinAcentos = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// La planta de la que habla un post: la primera cuyo nombre (o nombre latino) sale en el título.
// Si no hay ninguna, el post no lleva foto de planta (no se adivina).
export function plantaDelTexto(texto: string, plantas: PlantaWeb[]): PlantaWeb | null {
  const t = ` ${sinAcentos(texto)} `;
  const nombres = (p: PlantaWeb) => [p.nombre_es.split(/[(/]/)[0].trim(), p.nombre_latino ?? ''].filter((n) => n.length > 2);
  const candidatas = plantas
    .flatMap((p) => nombres(p).map((n) => ({ p, n: sinAcentos(n) })))
    .sort((a, b) => b.n.length - a.n.length);
  return candidatas.find(({ n }) => new RegExp(`[^a-z]${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z]`).test(t))?.p ?? null;
}

export function fechaCorta(iso: string) {
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Foto de un post: la de su planta (por el título); si no, su propia imagen si es una URL; si no, ninguna.
export function fotoPost(post: { title: string; image_url?: string | null }, plantas: PlantaWeb[]) {
  const planta = plantaDelTexto(post.title, plantas);
  const src = planta?.imagen ?? (post.image_url?.startsWith('http') ? post.image_url : null);
  return { planta, src };
}
