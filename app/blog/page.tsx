import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import TarjetaPost from '@/components/qh/TarjetaPost';
import { POSTS } from '@/lib/posts';
import { getPostsWeb, getPlantasWeb, fotoPost } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic'; // Publicar/Retirar desde Telegram se ve al momento (9-oct)

export const metadata: Metadata = {
  title: 'Blog — Nutrición KM0, Herbología & Bienestar',
  description: 'Artículos sobre nutrición de proximidad, herbología, depuración y bienestar holístico basados en ciencia y tradición.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog — Nutrición KM0, Herbología & Bienestar',
    description: 'Artículos sobre nutrición de proximidad, herbología, depuración y bienestar holístico basados en ciencia y tradición.',
    url: '/blog',
  },
};

const etiqueta = { margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FFB4A6', fontWeight: 600 } as const;

// Lista del blog con el diseño 4-dic (rejilla de "Lo último del herbolario"). Solo posts con published = true.
export default async function BlogPage() {
  const [supa, plantas] = await Promise.all([getPostsWeb(200), getPlantasWeb()]);
  const deSupa = supa.map((p) => ({ ...fotoPost(p, plantas), slug: p.slug, title: p.title, excerpt: p.excerpt, cat: p.category }));
  // Piezas diarias de Kimiko en el repo (slug con fecha): van primero, sin duplicar las de Supabase.
  const deKimiko = POSTS.filter((p) => /^\d{4}-\d{2}-\d{2}-/.test(p.slug) && !supa.some((s) => s.slug === p.slug))
    .map((p) => ({ ...fotoPost(p, plantas), slug: p.slug, title: p.title, excerpt: p.excerpt, cat: p.cat }));
  const posts = supa.length > 0 ? [...deKimiko, ...deSupa]
    : POSTS.map((p) => ({ ...fotoPost(p, plantas), slug: p.slug, title: p.title, excerpt: p.excerpt, cat: p.cat }));

  return (
    <QhShell activa="blog" fondo="#564A48">
      <section style={{ background: '#564A48', padding: '72px 64px 96px' }}>
        <p style={etiqueta}>Blog</p>
        <h1 style={{ margin: '0 0 16px', fontSize: 64, lineHeight: 1.05 }}>Lo último del herbolario</h1>
        <p style={{ margin: '0 0 48px', fontSize: 19, lineHeight: 1.6, maxWidth: 640, color: '#EDE3E0' }}>
          Artículos sobre plantas, nutrición km0 y bienestar, escritos con fuentes citadas.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 28, alignItems: 'start' }}>
          {posts.map((p) => (
            <TarjetaPost key={p.slug} href={`/blog/${p.slug}`} titulo={p.title} resumen={p.excerpt} src={p.src}
              alt={p.planta?.nombre_es ?? p.title} etiqueta={[p.cat, p.planta?.nombre_es].filter(Boolean).join(' · ')} />
          ))}
        </div>
      </section>
    </QhShell>
  );
}
