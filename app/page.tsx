import { Metadata } from 'next';
import Link from 'next/link';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import DiccionarioHover from '@/components/qh/DiccionarioHover';
import TarjetaPost from '@/components/qh/TarjetaPost';
import FormularioCorreo from '@/components/qh/FormularioCorreo';
import { getPlantasWeb, getPlantaWeb, getPostsWeb, fotoPost } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quantum Holistic — Te estamos cuidando',
  description:
    'Un espacio cómodo de cocina medicinal y plantas. Sabiduría ancestral y ciencia botánica, a tu ritmo. Aquí te estamos cuidando.',
  alternates: {
    canonical: 'https://quantum-holistic.com/',
    languages: { es: 'https://quantum-holistic.com/' },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://quantum-holistic.com/',
    siteName: 'Quantum Holistic',
    title: 'Quantum Holistic — Un ecosistema holístico',
    description: 'La planta y la mesa te cuidan. Plantas medicinales, cocina de temporada KM0, tradición y ciencia.',
    images: [{ url: '/images/og-default.jpg', width: 1059, height: 556 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quantum Holistic — Un ecosistema holístico',
    description: 'La planta y la mesa te cuidan. Sabiduría ancestral y ciencia botánica, sin promesas.',
    images: ['/images/og-default.jpg'],
  },
  robots: { index: true, follow: true },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Quantum Holistic',
  url: 'https://quantum-holistic.com/',
  description: 'Ecosistema holístico de cocina medicinal y plantas en Vilanova i la Geltrú (Garraf).',
  inLanguage: 'es',
  sameAs: ['https://instagram.com/kris.quantumholistic'],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      {/* SALAS DE LA WEB NUEVA */}
      <section style={{ background: '#150F26', padding: '64px 64px 8px' }}>
        <p style={etiqueta}>Las salas</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
          {([
            ['Diccionario de plantas', 'Cada planta, su nombre, su uso tradicional y su precaución.', '/diccionario'],
            ['Blog', 'Notas breves del herbolario, sin prisa.', '/blog'],
            ['Terapeutas', 'Profesionales del cuidado, cada uno en su rincón.', '/terapeutas'],
            ['Talleres', 'Aprender la planta, el plato y el ritual en compañía.', '/talleres'],
            ['Plantas madre', 'Las que alimentan, protegen y permanecen.', '/diccionario'],
            ['Plantas ancestrales', 'Tradiciones que se hablan: Mediterráneo, China y la India.', '/diccionario'],
            ['Plantas mágicas', 'Mágicas por el aroma, el gesto y la memoria.', '/diccionario'],
            ['Libros', 'Clásicos del herbolario y guías en preparación.', '/blog'],
            ['Quantum Pro', 'Quedarte cerca, mes a mes. Hoy, lista de espera.', '/#quantum-pro'],
          ] as [string, string, string][]).map(([t, d, href]) => (
            <Link key={t} href={href} className="cut card" style={{ background: '#2A2342', padding: 24, display: 'block' }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 24 }}>{t}</h2>
              <p style={{ margin: 0, lineHeight: 1.5, color: '#E6DDF0' }}>{d}</p>
            </Link>
          ))}
        </div>
        <p style={{ margin: '24px 0 0', color: '#cfc6e0' }}>
          Instagram:{' '}
          <a href="https://instagram.com/kris.quantumholistic" target="_blank" rel="noopener noreferrer" style={{ color: '#FF8A75', textDecoration: 'underline' }}>
            @kris.quantumholistic
          </a>
        </p>
      </section>

      {/* HERO */}
      <section style={{ background: '#2A2342', padding: '40px 64px 96px', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <p style={{ ...etiqueta, marginBottom: 16 }}>KM0 · Plantas medicinales · Ayurveda</p>
          <h1 style={{ margin: 0, fontSize: 76, lineHeight: 1.02 }}>Un <em style={{ color: '#FF8A75' }}>ecosistema holístico</em></h1>
          <p style={{ margin: '24px 0 36px', fontSize: 20, lineHeight: 1.55, maxWidth: 520, color: '#E6DDF0' }}>Plantas, cocina de cercanía y manos que acompañan. Entra despacio: aquí nadie te vende nada. Sabiduría ancestral y ciencia botánica, sin promesas imposibles.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link href="/diccionario" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '16px 32px' }}>Pasear por el diccionario →</Link>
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
            const { planta, src } = fotoPost(post, plantas);
            return (
              <TarjetaPost key={post.id} href={`/blog/${post.slug}`} titulo={post.title} src={src} alt={planta?.nombre_es ?? post.title}
                etiqueta={[post.category, planta?.nombre_es].filter(Boolean).join(' · ')} />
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
          <h2 style={{ margin: '0 0 16px', fontSize: 40 }}>Talleres presenciales</h2>
          <p style={{ margin: '0 0 28px', lineHeight: 1.6, fontSize: 18, color: '#EDE3F7' }}>Febrero y marzo de 2027 en Casa del Mar, Vilanova i la Geltrú, con Estudi 6: hierbas medicinales y herramientas digitales para cultivos.</p>
          <Link href="/talleres" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px' }}>Ver próximos talleres</Link>
        </div>
      </section>

      
      {/* QUANTUM PRO Y TERAPEUTAS: lista de espera por correo, sin cobro */}
      <section id="quantum-pro" style={{ background: '#2A2342', padding: '96px 64px', display: 'flex', flexWrap: 'wrap', gap: 32 }}>
        <div className="cut" style={{ flex: '1 1 400px', minWidth: 0, background: '#310D4F', padding: 48 }}>
          <p style={etiqueta}>Lista de espera</p>
          <h2 style={{ margin: '0 0 16px', fontSize: 40 }}>Apúntate a Quantum Pro</h2>
          <p style={{ margin: '0 0 28px', lineHeight: 1.6, fontSize: 18, color: '#E6DDF0' }}>
            Te avisamos cuando abra. Sin cobro ahora, sin compromiso.
          </p>
          <FormularioCorreo
            asunto="Lista de espera Quantum Pro"
            etiqueta="Déjanos tu correo y te cuidamos el sitio."
            placeholder="Cuéntanos qué te gustaría encontrar (opcional)"
            boton="Guardar mi sitio"
            modo="lista"
            source="waitlist_pro"
          />
        </div>
        <div className="cut" style={{ flex: '1 1 400px', minWidth: 0, background: '#4A1B72', padding: 48 }}>
          <p style={etiqueta}>Tu espacio en Quantum</p>
          <h2 style={{ margin: '0 0 16px', fontSize: 40 }}>¿Eres terapeuta?</h2>
          <p style={{ margin: '0 0 28px', lineHeight: 1.6, fontSize: 18, color: '#EDE3F7' }}>
            Tu perfil y tu voz dentro de Quantum. Escríbenos y lo miramos contigo.
          </p>
          <FormularioCorreo
            asunto="Espacio de terapeuta en Quantum"
            etiqueta="Cuéntanos quién eres y cómo trabajas."
            placeholder="Tu especialidad y tu ciudad"
            boton="Enviar por correo"
          />
        </div>
      </section>

{/* PANAL */}
      <section style={{ background: '#1C1306', padding: '96px 64px' }}>
        <p style={etiqueta}>Mapa</p>
        <h2 style={h2}>Todo lo que hay en Quantum</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 1100, margin: '0 auto' }}>
          {([
            ['Diccionario', '/diccionario', '#310D4F'], ['Blog', '/blog', '#564A48'], ['Elaboración', '/#proceso', '#7E7041', '#17120A'],
            ['Terapeutas', '/terapeutas', '#2A2342'], ['Talleres presenciales', '/talleres', '#4A1B72'],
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
