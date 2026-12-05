import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import { getPlantaWeb, getPlantasWeb, CAT_LABEL, type FichaCientifica } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

// Solo enlaces https a fuentes; cualquier otra cosa se ignora.
function fuentesValidas(f?: FichaCientifica['fuentes']) {
  return (Array.isArray(f) ? f : []).filter((x) => typeof x?.url === 'string' && x.url.startsWith('https://') && x.titulo);
}
const lista = (x: unknown): string[] => (Array.isArray(x) ? x.filter((s) => typeof s === 'string' && s.trim()) : []);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPlantaWeb(slug);
  if (!p) return { title: 'Planta no encontrada' };
  const latino = p.nombre_latino ? ` (${p.nombre_latino})` : '';
  const title = `${p.nombre_es} — Diccionario de plantas`;
  const description = p.completa
    ? `${p.nombre_es}${latino}: cómo reconocerla, usos tradicionales y precauciones.`
    : `${p.nombre_es}${latino}. Ficha en preparación.`;
  const canonical = `/diccionario/${p.slug}`;
  return { title, description, alternates: { canonical }, openGraph: { title, description, url: canonical, type: 'article' },
    ...(p.completa ? {} : { robots: { index: false, follow: true } }) };
}

const tituloSeccion = { margin: '0 0 16px', fontSize: 36 } as const;
const AVISO = 'Esta información es divulgativa y no sustituye la consulta con un profesional sanitario.';

// Ficha (docs/diseno-web-4-dic/Planta.dc.html). Usos, preparación y precauciones solo con ficha verificada.
export default async function PlantaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, todas] = await Promise.all([getPlantaWeb(slug), getPlantasWeb()]);
  if (!p) notFound();

  const fc = p.fc;
  const fm = p.fm;
  const indicaciones = lista(fc?.indicaciones);
  const propiedades = lista(fc?.propiedades);
  const contra = lista(fc?.contraindicaciones);
  const fuentes = fuentesValidas(fc?.fuentes);
  const cat = p.categoria ? CAT_LABEL[p.categoria] : null;

  const i = todas.findIndex((x) => x.slug === p.slug);
  const otras = [...todas.slice(i + 1), ...todas.slice(0, Math.max(i, 0))].filter((x) => x.slug !== p.slug && x.imagen).slice(0, 4);

  return (
    <QhShell activa="diccionario" fondo="#1C1306">
      {/* CABECERA DE FICHA */}
      <section style={{ background: '#310D4F', padding: 64, display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 440px', minWidth: 0 }}>
          <p style={{ margin: '0 0 16px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>
            <Link href="/diccionario">Diccionario</Link>{cat && ` / ${cat}`}
          </p>
          <h1 style={{ margin: 0, fontSize: 84, lineHeight: 1 }}>{p.nombre_es}</h1>
          {p.nombre_latino && <p style={{ margin: '12px 0 28px', fontSize: 24, fontStyle: 'italic', color: '#E6DDF0' }}>{p.nombre_latino}</p>}
          {fc?.familia_botanica && (
            <p style={{ margin: '0 0 32px', fontSize: 19, lineHeight: 1.6, maxWidth: 520, color: '#EDE3F7' }}>Familia {fc.familia_botanica}.</p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {fc?.parte_usada && <span className="cut" style={{ background: '#4A1B72', padding: '10px 20px', fontWeight: 500 }}>{fc.parte_usada}</span>}
            <span className="cut" style={{ background: '#4A1B72', padding: '10px 20px', fontWeight: 500 }}>{p.completa ? 'Ficha verificada' : 'Ficha en preparación'}</span>
          </div>
        </div>
        <div style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', justifyContent: 'center' }}>
          {/* data-qh-credito-foto: Kimiko solo aplica una foto de Commons si ve esta marca en producción (webhook.js). */}
          <figure data-qh-credito-foto="v1" style={{ margin: 0, maxWidth: 480, width: '100%' }}>
            <div style={{ background: '#F6EFE4', borderRadius: '24px 24px 24px 140px', padding: 24 }}>
              <Foto src={p.imagen} alt={p.nombre_es} className="alta" style={{ height: 600, objectFit: 'contain' }} />
            </div>
            {p.credito && (
              <figcaption style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5, color: '#EDE3F7' }}>
                Foto: {p.credito.autor} ·{' '}
                {p.credito.licencia_url ? <a href={p.credito.licencia_url} rel="license noopener" target="_blank" style={{ color: 'inherit' }}>{p.credito.licencia}</a> : p.credito.licencia}
                {p.credito.fuente_url && <> · <a href={p.credito.fuente_url} rel="noopener" target="_blank" style={{ color: 'inherit' }}>Wikimedia Commons</a></>}
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      {!p.completa && (
        <section style={{ background: '#2A2342', padding: '80px 64px' }}>
          <div style={{ maxWidth: 880, border: '2px solid #FF8A75', borderRadius: '24px 24px 24px 80px', padding: 40 }}>
            <h2 style={{ ...tituloSeccion, color: '#FFB4A6' }}>Ficha en preparación</h2>
            <p style={{ margin: 0, lineHeight: 1.65, fontSize: 17 }}>Publicamos los usos y las precauciones de cada planta solo cuando su ficha está verificada. {AVISO}</p>
          </div>
        </section>
      )}

      {p.completa && (indicaciones.length > 0 || propiedades.length > 0 || fc?.posologia) && (
        <section style={{ background: '#7E7041', padding: '96px 64px', color: '#17120A' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            {(indicaciones.length > 0 || propiedades.length > 0) && (
              <div className="cut" style={{ flex: '1 1 420px', minWidth: 0, background: '#F6EFE4', padding: 40 }}>
                <h2 style={tituloSeccion}>Usos tradicionales</h2>
                <ul className="lista" style={{ fontSize: 17 }}>{[...indicaciones, ...propiedades].map((t, k) => <li key={k}>{t}</li>)}</ul>
              </div>
            )}
            {fc?.posologia && (
              <div className="cut" style={{ flex: '1 1 420px', minWidth: 0, background: '#F6EFE4', padding: 40 }}>
                <h2 style={tituloSeccion}>Preparación</h2>
                <p style={{ margin: 0, lineHeight: 1.65, fontSize: 17 }}>{fc.posologia}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {p.completa && (
        <section style={{ background: '#1C1306', padding: '80px 64px' }}>
          <div style={{ maxWidth: 880, border: '2px solid #FF8A75', borderRadius: '24px 24px 24px 80px', padding: 40 }}>
            <h2 style={{ ...tituloSeccion, margin: '0 0 12px', color: '#FFB4A6' }}>Precauciones</h2>
            {contra.length > 0 && <ul className="lista" style={{ fontSize: 17, marginBottom: 16 }}>{contra.map((t, k) => <li key={k}>{t}</li>)}</ul>}
            <p style={{ margin: 0, lineHeight: 1.65, fontSize: 17 }}>{AVISO}</p>
            {fuentes.length > 0 && (
              <p style={{ margin: '20px 0 0', fontSize: 15, color: '#D9CDB4' }}>
                Fuentes: {fuentes.map((f, k) => <span key={k}>{k > 0 && ' · '}<a href={f.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>{f.titulo}</a></span>)}
              </p>
            )}
          </div>
        </section>
      )}

      {p.completa && (fm?.simbolismo || fm?.uso_ceremonial) && (
        <section style={{ background: '#2A2342', padding: '80px 64px' }}>
          <h2 style={{ margin: '0 0 32px', fontSize: 40 }}>Tradición</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {fm.simbolismo && <div className="cut" style={{ background: '#4A1B72', padding: 28 }}><h3 style={{ margin: '0 0 8px', fontSize: 24 }}>Simbolismo</h3><p style={{ margin: 0, lineHeight: 1.55, color: '#EDE3F7' }}>{fm.simbolismo}</p></div>}
            {fm.uso_ceremonial && <div className="cut" style={{ background: '#4A1B72', padding: 28 }}><h3 style={{ margin: '0 0 8px', fontSize: 24 }}>Uso ceremonial</h3><p style={{ margin: 0, lineHeight: 1.55, color: '#EDE3F7' }}>{fm.uso_ceremonial}</p></div>}
          </div>
        </section>
      )}

      {otras.length > 0 && (
        <section style={{ background: '#564A48', padding: '80px 64px' }}>
          <h2 style={{ margin: '0 0 32px', fontSize: 40 }}>Sigue explorando</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20 }}>
            {otras.map((o) => (
              <Link key={o.slug} href={`/diccionario/${o.slug}`} style={{ display: 'block', background: '#F6EFE4', color: '#1C1306', borderRadius: '16px 16px 16px 60px', overflow: 'hidden' }}>
                <Foto src={o.imagen} alt={o.nombre_es} style={{ height: 240, objectFit: 'contain' }} />
                <p className="serif" style={{ margin: 0, padding: '12px 20px 20px', fontSize: 22 }}>{o.nombre_es}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </QhShell>
  );
}
