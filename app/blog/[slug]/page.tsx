import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import CopiarEnlace from '@/components/qh/CopiarEnlace';
import AdminPostControls from '@/components/ui/AdminPostControls';
import { requireAdmin } from '@/lib/require-admin';
import { getPostBySlug } from '@/lib/posts';
import { getPostWeb, getPostsWeb, getPlantasWeb, getPlantaWeb, plantaDelTexto, fechaCorta } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://quantum-holistic.com';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supa = await getPostWeb(slug);
  const post = supa ?? getPostBySlug(slug);
  if (!post) return {};
  const canonical = `/blog/${slug}`;
  const imageUrl = supa?.image_url;
  const ogImage = imageUrl?.startsWith('http') ? imageUrl : '/images/og-default.jpg';
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: { title: post.title, description: post.excerpt, url: canonical, type: 'article', images: [ogImage] },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: [ogImage] },
  };
}

// Post del blog (docs/diseno-web-4-dic/Articulo.dc.html). Solo posts con published = true.
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [supa, plantas, relacionados] = await Promise.all([getPostWeb(slug), getPlantasWeb(), getPostsWeb(3, slug)]);
  const estatico = getPostBySlug(slug);
  if (!supa && !estatico) notFound();

  const title = supa?.title ?? estatico!.title;
  const excerpt = supa?.excerpt ?? estatico!.excerpt;
  const content = supa?.content ?? estatico!.content;
  const cat = supa?.category ?? estatico!.cat;
  const date = supa ? fechaCorta(supa.created_at) : estatico!.date;
  const readTime = estatico?.readingTime ?? '5 min';
  const isAdmin = supa ? Boolean(await requireAdmin().catch(() => null)) : false;

  // La foto es la de la planta de la que habla el post (por su título). Si no habla de ninguna, la del post o el hueco.
  const planta = plantaDelTexto(title, plantas);
  const ficha = planta ? await getPlantaWeb(planta.slug) : null;
  const foto = planta?.imagen ?? (supa?.image_url?.startsWith('http') ? supa.image_url : null);

  const imagenSeo = supa?.image_url?.startsWith('http') ? supa.image_url : `${SITE_URL}/images/og-default.jpg`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: title.slice(0, 110), description: excerpt, image: [imagenSeo],
    ...(supa ? { datePublished: supa.created_at } : {}), inLanguage: 'es', mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    author: { '@type': 'Organization', name: 'Quantum Holistic', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Quantum Holistic', url: SITE_URL },
  }).replace(/</g, '\\u003c');

  const chip = { background: '#2A2342', color: '#F6EFE4', padding: '10px 18px', fontSize: 15 } as const;

  return (
    <QhShell activa="blog" fondo="#F6EFE4" color="#1C1306">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {supa && isAdmin && <AdminPostControls id={supa.id} title={title} excerpt={excerpt} content={content} />}

      {/* PORTADA DEL ARTÍCULO */}
      <section style={{ background: '#564A48', color: '#F6EFE4', padding: '72px 64px 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ margin: '0 0 16px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FFB4A6', fontWeight: 600 }}>
            <Link href="/blog">Blog</Link>{cat && ` · ${cat}`} · {date}
          </p>
          <h1 style={{ margin: '0 0 20px', fontSize: 64, lineHeight: 1.05 }}>{title}</h1>
          {excerpt && <p style={{ margin: '0 0 48px', fontSize: 20, lineHeight: 1.6, color: '#EDE3E0' }}>{excerpt}</p>}
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto', borderRadius: '24px 24px 0 0', overflow: 'hidden', background: '#F6EFE4' }}>
          <Foto src={foto} alt={planta ? planta.nombre_es : title} className="alta" style={{ height: 520, objectFit: planta ? 'contain' : 'cover' }} />
        </div>
      </section>

      {/* CUERPO */}
      <section style={{ padding: '72px 64px' }}>
        <div className="prosa" style={{ maxWidth: 720, margin: '0 auto', fontSize: 19, lineHeight: 1.75 }}>
          <p style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 600, color: '#7a2a1c' }}>FICHA RÁPIDA</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '0 0 40px' }}>
            {planta?.nombre_latino && <span className="cut" style={{ ...chip, fontStyle: 'italic' }}>{planta.nombre_latino}</span>}
            {ficha?.fc?.parte_usada && <span className="cut" style={chip}>Parte usada: {ficha.fc.parte_usada}</span>}
            <span className="cut" style={chip}>Lectura: {readTime}</span>
          </div>

          <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br/>') }} />

          <div style={{ border: '2px solid #B23A27', borderRadius: '24px 24px 24px 80px', padding: 32, margin: '40px 0' }}>
            <h2 style={{ fontSize: 30, margin: '0 0 10px', color: '#8E2A1A' }}>Precauciones</h2>
            <p style={{ margin: 0 }}>Información divulgativa: no sustituye la consulta con un profesional sanitario.</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', borderTop: '1px solid #d8ccb6', paddingTop: 28 }}>
            <span style={{ fontWeight: 600 }}>Compartir</span>
            <CopiarEnlace />
            {planta && (
              <Link href={`/diccionario/${planta.slug}`} className="cut btn" style={{ background: '#FF8A75', padding: '12px 24px', textDecoration: 'none', color: '#1C1306' }}>
                Ver {planta.nombre_es.toLowerCase()} en el diccionario
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* RELACIONADOS */}
      {relacionados.length > 0 && (
        <section style={{ background: '#2A2342', color: '#F6EFE4', padding: '80px 64px' }}>
          <h2 style={{ margin: '0 0 32px', fontSize: 40 }}>Sigue leyendo</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {relacionados.map((r) => {
              const pr = plantaDelTexto(r.title, plantas);
              return (
                <Link key={r.id} href={`/blog/${r.slug}`} style={{ display: 'block', background: '#F6EFE4', color: '#1C1306', borderRadius: '20px 20px 20px 70px', overflow: 'hidden' }}>
                  <Foto src={pr?.imagen} alt={pr?.nombre_es ?? r.title} style={{ height: 240, objectFit: 'contain' }} />
                  <p className="serif" style={{ margin: 0, padding: '16px 24px 24px', fontSize: 22 }}>{r.title}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </QhShell>
  );
}
