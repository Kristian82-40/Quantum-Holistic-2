'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { IMG_MUNECA, IMG_ROSA, IMG_VALERIANA } from './imagenes';

type Pieza = { fecha: string; mes: string; red: string; tema: string; titulo: string; lugar: string; img: string; alt: string; url: string };
const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
const piezas: Pieza[] = [
  { fecha: '1 ene 2027', mes: 'Enero 2027', red: 'Web', tema: 'Plantas', titulo: 'Calçot', lugar: 'Valls · quantum-holistic.com', img: W + '8/8e/Cal%C3%A7ots_04.jpg/960px-Cal%C3%A7ots_04.jpg', alt: 'Calçots asados', url: 'https://quantum-holistic.com/blog/2027-01-01-calcot-enero-huerta-fuego-mesa-compartida/' },
  { fecha: '31 dic 2026', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Profesiones', titulo: 'Tu muñeca, gesto a gesto', lugar: '@kris.biozen', img: IMG_MUNECA, alt: 'Carrusel sobre la muñeca del cocinero', url: 'https://www.instagram.com/p/Dhm1kXQjDiD/' },
  { fecha: '31 dic 2026', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Uva', lugar: 'Vinalopó · quantum-holistic.com', img: W + 'e/e2/Vitis_vinifera.jpg/960px-Vitis_vinifera.jpg', alt: 'Racimos de uva en la vid', url: 'https://quantum-holistic.com/blog/2026-12-31-uva-vitis-vinifera-doce-uvas-ano-que-empieza-cuidando/' },
  { fecha: '31 dic 2026', mes: 'Diciembre 2026', red: 'Facebook', tema: 'Comunidad', titulo: 'Argentinos en Bristol', lugar: 'Bristol · Facebook', img: '', alt: 'Bristol', url: 'https://facebook.com/groups/argentinosenbristol/permalink/29687412114259399/' },
  { fecha: '30 dic 2026', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Naranja dulce', lugar: 'quantum-holistic.com', img: W + 'e/e7/Sapindales_-_Citrus_sinensis_-_10.jpg/960px-Sapindales_-_Citrus_sinensis_-_10.jpg', alt: 'Naranjas en el árbol', url: 'https://quantum-holistic.com/blog/2026-12-30-naranja-dulce-citrus-sinensis-sol-de-invierno/' },
  { fecha: '29 dic 2026', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Alcachofa', lugar: 'quantum-holistic.com', img: W + '6/6d/Artichoke_J1.jpg/960px-Artichoke_J1.jpg', alt: 'Alcachofa', url: 'https://quantum-holistic.com/blog/2026-12-29-alcachofa-cynara-scolymus-flor-de-invierno-que-se-cuida/' },
  { fecha: '28 dic 2026', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Laurel', lugar: 'quantum-holistic.com', img: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Loureiro%2C_Laurus_nobilis.jpg', alt: 'Laurel, Laurus nobilis', url: 'https://quantum-holistic.com/blog/2026-12-28-laurel-laurus-nobilis-cuidar-la-cocina-de-invierno/' },
  { fecha: '20 dic 2026', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Plantas', titulo: 'Rosa en diciembre', lugar: '@kris.quantumholistic', img: IMG_ROSA, alt: 'Rosa roja con gotas', url: 'https://www.instagram.com/p/DhKxF5ejARy/' },
  { fecha: '15 dic 2026', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Plantas', titulo: 'Valeriana', lugar: '@kris.quantumholistic', img: IMG_VALERIANA, alt: 'Valeriana en flor', url: 'https://www.instagram.com/p/Dg-hgR1iUsW/' },
];

export default function TimelinePage() {
  const [red, setRed] = useState('Todas');
  const visibles = useMemo(() => piezas.filter(p => red === 'Todas' || p.red === red), [red]);
  const meses = Array.from(new Set(visibles.map(p => p.mes)));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.qh-card') ?? [];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('qh-in'); io.unobserve(e.target); } }), { threshold: .15 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [visibles]);
  const btn = (a: boolean) => ({ padding: '9px 18px', borderRadius: 999, border: '2px solid #F6EFE4', background: a ? '#FF8A75' : 'transparent', color: a ? '#1C1306' : '#F6EFE4', font: 'inherit', cursor: 'pointer' } as const);
  return (
    <main style={{ background: '#2A2342', color: '#F6EFE4', minHeight: '100vh', padding: '48px 20px 72px', fontFamily: 'inherit' }}>
      <style>{`.qh-card{opacity:0;transform:translateX(-56px);transition:opacity 1.1s ease,transform 1.1s ease,box-shadow .35s ease}.qh-card:nth-child(even){transform:translateX(56px)}.qh-card.qh-in{opacity:1;transform:translateX(0)}.qh-card:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 18px 44px rgba(0,0,0,.45)}.qh-card img{transition:transform .8s ease}.qh-card:hover img{transform:scale(1.07)}@media (prefers-reduced-motion:reduce){.qh-card{opacity:1;transform:none;transition:none}}`}</style>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontSize: 44, margin: '0 0 6px' }}>Timeline Quantum</h1>
        <p style={{ margin: '0 0 24px', opacity: .85 }}>Todo lo publicado, en casa.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
          {['Todas', 'Web', 'Instagram', 'Facebook'].map(r => <button key={r} style={btn(red === r)} onClick={() => setRed(r)}>{r}</button>)}
        </div>
        {meses.map(mes => (
          <section key={mes} style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 28, margin: '0 0 16px' }}>{mes}</h2>
            <div style={{ display: 'flex', gap: 18, overflowX: 'auto', paddingBottom: 14, scrollSnapType: 'x mandatory' }}>
              {visibles.filter(p => p.mes === mes).map(p => (
                <a key={p.url} className="qh-card" href={p.url} style={{ flex: '0 0 300px', scrollSnapAlign: 'start', background: '#1C1306', borderRadius: 20, overflow: 'hidden', color: '#F6EFE4', textDecoration: 'none' }}>
                  {p.img
                    ? <img src={p.img} alt={p.alt} loading="lazy" style={{ width: '100%', height: 300, objectFit: 'cover', display: 'block' }} />
                    : <div aria-label={p.alt} style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, background: 'linear-gradient(160deg,#3E5C50,#1C1306)' }}>📍</div>}
                  <div style={{ padding: '16px 18px 18px' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>{p.titulo}</div>
                    <div style={{ marginTop: 8, color: '#FFB4A6' }}>📍 {p.lugar}</div>
                    <div style={{ marginTop: 4, opacity: .75, fontSize: 14 }}>{p.fecha} · {p.red}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
        <p style={{ fontSize: 14, opacity: .7 }}>Sin diagnósticos ni promesas. Siempre con tu médico. · <a href="/" style={{ color: '#E8B34B' }}>Quantum Holistic</a></p>
      </div>
    </main>
  );
}
