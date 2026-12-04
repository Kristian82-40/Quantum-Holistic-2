import { Metadata } from 'next';
import Link from 'next/link';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import DiccionarioHover from '@/components/qh/DiccionarioHover';
import { getPlantasWeb, getPlantaWeb, getPostsWeb, plantaDelTexto } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quantum Holistic — Diccionario de plantas medicinales',
};

// Portada (docs/diseno-web-4-dic/Main.dc.html).
const LISTA_PORTADA = ['albahaca', 'arnica', 'bardana', 'calendula', 'diente-de-leon', 'equinacea', 'ganoderma', 'ginkgo'];

const etiqueta = { margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 } as const;
const h2 = { margin: '0 0 48px', fontSize: 52 } as const;

export default async function HomePage() {
  const [plantas, calendula, posts] = await Promise.all([getPlantasWeb(), getPlantaWeb('calendula'), getPostsWeb(3)]);
  const porSlug = new Map(plantas.map((p) => [p.slug, p]));
  const lista = LISTA_PORTADA.map((s) => porSlug.get(s)).filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, nombre: p.nombre_es, latin: p.nombre_latino, imagen: p.imagen }));
  const albahaca = porSlug.get('albahaca');
  const fc = calendula?.fc;

  // "Caléndula, pieza a pieza": solo datos de su ficha verificada.
  const piezas = [
    { t: 'Familia', d: fc?.familia_botanica },
    { t: 'Parte usada', d: fc?.parte_usada },
    { t: 'Usos tradicionales', d: fc?.indicaciones?.join('. ') },
    { t: 'Precauciones', d: fc?.contraindicaciones?.join('. ') },
  ].filter((x) => x.d);

  return (
    <QhShell cta>
      {/* HERO */}
      <section style={{ background: '#2A2342', padding: '40px 64px 96px', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <p style={{ ...etiqueta, marginBottom: 16 }}>Plantas · Tradición · Ciencia</p>
          <h1 style={{ margin: 0, fontSize: 76, lineHeight: 1.02 }}>La planta, reconocida <em style={{ color: '#FF8A75' }}>pieza a pieza</em></h1>
          <p style={{ margin: '24px 0 36px', fontSize: 20, lineHeight: 1.55, maxWidth: 520, color: '#E6DDF0' }}>Un diccionario de plantas medicinales con sus rasgos propios, para que sepas inequívocamente cuál tienes delante. Sabiduría ancestral, mirada de hoy.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link href="/diccionario" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '16px 32px' }}>Explorar el diccionario</Link>
            <Link href="/blog" className="cut btn" style={{ border: '2px solid #F6EFE4', color: '#F6EFE4', padding: '14px 30px' }}>Leer el blog</Link>
          </div>
        </div>
        <div className="heroimg" style={{ flex: '1 1 420px', minWidth: 0, position: 'relative', display: 'flex', justifyContent: 'center', minHeight: 560 }}>
          <div style={{ position: 'absolute', right: '8%', top: 30, width: '62%', height: 500, background: '#310D4F', borderRadius: '200px 200px 24px 24px' }} />
          <div style={{ position: 'absolute', left: '2%', top: 80, width: '34%', transform: 'rotate(-4deg)', zIndex: 1 }}>
            <Foto src={albahaca?.imagen} alt="Albahaca, ilustración botánica" className="secundaria" style={{ height: 420, objectFit: 'cover', borderRadius: 16, background: '#F6EFE4' }} />
          </div>
          <div style={{ position: 'relative', width: '58%' }}>
            <Foto src={calendula?.imagen} alt="Caléndula en flor" className="principal" style={{ height: 540, objectFit: 'cover', borderRadius: '24px 24px 24px 120px', background: '#F6EFE4', boxShadow: '0 30px 60px rgba(0,0,0,.35)' }} />
          </div>
        </div>
      </section>

      {/* DICCIONARIO */}
      <section id="diccionario" style={{ background: '#1C1306', padding: '96px 64px', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
        <DiccionarioHover plantas={lista} />
      </section>

      {/* PIEZA A PIEZA */}
      {calendula && (
        <section style={{ background: '#310D4F', padding: '96px 64px' }}>
          <p style={etiqueta}>Planta destacada</p>
          <h2 style={h2}>Caléndula, pieza a pieza</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
            <Link href="/diccionario/calendula" style={{ flex: '1 1 380px', minWidth: 0, background: '#F6EFE4', borderRadius: 24, padding: 20, maxWidth: 520 }}>
              <Foto src={calendula.imagen} alt="Caléndula" className="alta" style={{ height: 560, objectFit: 'contain' }} />
            </Link>
            <div className="grid2" style={{ flex: '1 1 420px', minWidth: 0, display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 20 }}>
              {piezas.length ? piezas.map((x) => (
                <div key={x.t} className="cut" style={{ background: '#4A1B72', padding: 28 }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 26, color: '#FFB4A6' }}>{x.t}</h3>
                  <p style={{ margin: 0, lineHeight: 1.55, color: '#EDE3F7' }}>{x.d}</p>
                </div>
              )) : (
                <div className="cut" style={{ background: '#4A1B72', padding: 28 }}><p style={{ margin: 0, color: '#EDE3F7' }}>Ficha en preparación.</p></div>
              )}
              {piezas.length > 0 && (
                <p style={{ gridColumn: '1 / -1', margin: 0, fontSize: 14, color: '#cfc6e0' }}>Información divulgativa: no sustituye la consulta con un profesional sanitario.</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PROCESO */}
      <section id="proceso" style={{ background: '#7E7041', padding: '96px 64px', color: '#17120A' }}>
        <p style={{ ...etiqueta, color: '#2A1F05' }}>De la planta a la preparación</p>
        <h2 style={h2}>Tres formas de trabajar la planta</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
          {[['01', 'Hidrolato', 'Destilación suave del agua de la planta.'], ['02', 'Infusión', 'Agua caliente, tiempo y planta seca o fresca.'], ['03', 'Crema', 'Maceración en aceite y cera para la piel.']].map(([n, t, d]) => (
            <div key={n} className="cut" style={{ background: '#F6EFE4', padding: 36, minHeight: 220 }}>
              <p className="serif" style={{ margin: '0 0 12px', fontSize: 44, color: '#B23A27' }}>{n}</p>
              <h3 style={{ margin: '0 0 10px', fontSize: 30 }}>{t}</h3>
              <p style={{ margin: 0, lineHeight: 1.55 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" style={{ background: '#564A48', padding: '96px 64px' }}>
        <p style={{ ...etiqueta, color: '#FFB4A6' }}>Blog</p>
        <h2 style={h2}>Lo último del herbolario</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 28 }}>
          {posts.map((post) => {
            const planta = plantaDelTexto(post.title, plantas);
            return (
              <Link key={post.id} href={`/blog/${post.slug}`} className="card" style={{ display: 'block', background: '#F6EFE4', color: '#1C1306', borderRadius: '20px 20px 20px 80px', overflow: 'hidden' }}>
                <Foto src={planta?.imagen} alt={planta?.nombre_es ?? post.title} style={{ height: 320, objectFit: 'contain', background: '#F6EFE4' }} />
                <div style={{ padding: '24px 28px 32px' }}>
                  <p style={{ margin: '0 0 6px', fontSize: 13, color: '#7a2a1c', fontWeight: 600, textTransform: 'uppercase' }}>{[post.category, planta?.nombre_es].filter(Boolean).join(' · ')}</p>
                  <h3 style={{ margin: 0, fontSize: 26 }}>{post.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* TERAPEUTAS / TALLERES */}
      <section id="terapeutas" style={{ background: '#2A2342', padding: '96px 64px', display: 'flex', flexWrap: 'wrap', gap: 32 }}>
        <div className="cut" style={{ flex: '1 1 400px', minWidth: 0, background: '#310D4F', padding: 48 }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 40 }}>Terapeutas</h2>
          <p style={{ margin: '0 0 28px', lineHeight: 1.6, fontSize: 18, color: '#E6DDF0' }}>Una red de profesionales que trabajan con plantas y medicina tradicional.</p>
          <Link href="/terapeutas" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px' }}>Ver terapeutas</Link>
        </div>
        <div id="talleres" className="cut" style={{ flex: '1 1 400px', minWidth: 0, background: '#4A1B72', padding: 48 }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 40 }}>Talleres en directo</h2>
          <p style={{ margin: '0 0 28px', lineHeight: 1.6, fontSize: 18, color: '#EDE3F7' }}>Aprende a preparar tus remedios, en grupo y paso a paso.</p>
          <Link href="/talleres" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px' }}>Ver próximos talleres</Link>
        </div>
      </section>

      {/* PANAL */}
      <section style={{ background: '#1C1306', padding: '96px 64px' }}>
        <p style={etiqueta}>Mapa</p>
        <h2 style={h2}>Todo lo que hay en Quantum</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 1100, margin: '0 auto' }}>
          {([
            ['Diccionario', '/diccionario', '#310D4F'], ['Blog', '/blog', '#564A48'], ['Elaboración', '/#proceso', '#7E7041', '#17120A'],
            ['Terapeutas', '/terapeutas', '#2A2342'], ['Talleres en directo', '/talleres', '#4A1B72'],
            ['Podcast', null, '#FF8A75', '#1C1306'], ['Libros', null, '#310D4F'], ['Juegos', null, '#564A48'],
          ] as [string, string | null, string, string?][]).map(([t, href, bg, fg]) =>
            href
              ? <Link key={t} href={href} className="hex" style={{ background: bg, color: fg }}>{t}</Link>
              : <span key={t} className="hex" title="Próximamente" style={{ background: bg, color: fg }}>{t}</span>
          )}
        </div>
      </section>
    </QhShell>
  );
}
