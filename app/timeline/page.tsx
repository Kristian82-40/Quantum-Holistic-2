'use client';
import { useMemo, useState } from 'react';

type Pieza = { fecha: string; mes: string; red: string; tema: string; titulo: string; texto: string; url: string };
const piezas: Pieza[] = [
  { fecha: '2027-01-01', mes: 'Enero 2027', red: 'Web', tema: 'Plantas', titulo: 'Calçot: enero en la huerta', texto: 'Fuego breve y mesa compartida. Pieza Kimiko del día.', url: 'https://quantum-holistic.com/blog/2027-01-01-calcot-enero-huerta-fuego-mesa-compartida/' },
  { fecha: '2026-12-31', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Profesiones', titulo: 'Tu muñeca no se rompe en un servicio', texto: 'Carrusel @kris.biozen, profesión cocinero, ES/EN.', url: 'https://www.instagram.com/p/Dhm1kXQjDiD/' },
  { fecha: '2026-12-31', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Uva: doce uvas, un año que empieza cuidando', texto: 'Pieza Kimiko de fin de año, con precauciones.', url: 'https://quantum-holistic.com/blog/2026-12-31-uva-vitis-vinifera-doce-uvas-ano-que-empieza-cuidando/' },
  { fecha: '2026-12-31', mes: 'Diciembre 2026', red: 'Facebook', tema: 'Comunidad', titulo: 'Argentinos en Bristol: juntada', texto: 'Publicación en el grupo Argentinos En Bristol.', url: 'https://facebook.com/groups/argentinosenbristol/permalink/29687412114259399/' },
  { fecha: '2026-12-30', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Naranja dulce: sol de invierno', texto: 'Vitamina C, fibra y absorción, sin promesas.', url: 'https://quantum-holistic.com/blog/2026-12-30-naranja-dulce-citrus-sinensis-sol-de-invierno/' },
  { fecha: '2026-12-29', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Alcachofa: flor de invierno que se cuida', texto: 'Pieza Kimiko de temporada.', url: 'https://quantum-holistic.com/blog/2026-12-29-alcachofa-cynara-scolymus-flor-de-invierno-que-se-cuida/' },
  { fecha: '2026-12-28', mes: 'Diciembre 2026', red: 'Web', tema: 'Plantas', titulo: 'Laurel: cuidar la cocina de invierno', texto: 'Laurus nobilis, uso y precauciones.', url: 'https://quantum-holistic.com/blog/2026-12-28-laurel-laurus-nobilis-cuidar-la-cocina-de-invierno/' },
  { fecha: '2026-12-20', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Plantas', titulo: 'Rosa en @kris.quantumholistic', texto: 'Pieza Quantum en Instagram.', url: 'https://www.instagram.com/p/DhKxF5ejARy/' },
  { fecha: '2026-12-15', mes: 'Diciembre 2026', red: 'Instagram', tema: 'Plantas', titulo: 'Valeriana en @kris.quantumholistic', texto: 'Pieza Quantum en Instagram, con precauciones.', url: 'https://www.instagram.com/p/Dg-hgR1iUsW/' },
];
const cadencias = [
  ['Blog / Kimiko', 'Diaria', 'Planta de temporada, pieza madre buscable.'],
  ['Instagram Biozen', 'Semanal piloto', 'Carrusel o reel adaptado, no copia.'],
  ['Instagram Quantum', 'Semanal piloto', 'Planta, historia con enlace a la web.'],
  ['Talleres', 'Quincenal', 'Novedades Casa del Mar / Estudi 6.'],
  ['Timeline', 'Actualización semanal', 'Archivo por mes, filtros y aprendizaje.'],
];

export default function TimelinePage() {
  const [red, setRed] = useState('Todas');
  const [tema, setTema] = useState('Todos');
  const visibles = useMemo(() => piezas.filter(p => (red === 'Todas' || p.red === red) && (tema === 'Todos' || p.tema === tema)), [red, tema]);
  const meses = Array.from(new Set(visibles.map(p => p.mes)));
  const btn = (activo: boolean) => ({ padding: '10px 16px', borderRadius: 999, border: '2px solid #F6EFE4', background: activo ? '#FF8A75' : 'transparent', color: activo ? '#1C1306' : '#F6EFE4', font: 'inherit', cursor: 'pointer' } as const);
  return (
    <main style={{ background: '#2A2342', color: '#F6EFE4', minHeight: '100vh', padding: '56px 24px 80px', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>Timeline Quantum · Piloto 30 días</p>
        <h1 style={{ fontSize: 56, lineHeight: 1.05, margin: '12px 0' }}>Todo lo publicado, en casa</h1>
        <p style={{ fontSize: 20, lineHeight: 1.6, maxWidth: 760 }}>La web es la casa y el archivo. Las redes son el escaparate. Aquí se desliza por mes, se filtra por red y tema, y aprendemos qué cala: guardados, clics y contactos, no solo likes. Métricas del piloto: aún sin datos inventados, se miden desde hoy.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '28px 0 12px' }} aria-label="Filtro por red">
          {['Todas', 'Web', 'Instagram', 'Facebook'].map(r => <button key={r} style={btn(red === r)} onClick={() => setRed(r)}>{r}</button>)}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 36 }} aria-label="Filtro por tema">
          {['Todos', 'Plantas', 'Profesiones', 'Comunidad'].map(t => <button key={t} style={btn(tema === t)} onClick={() => setTema(t)}>{t}</button>)}
        </div>
        {meses.map(mes => (
          <section key={mes} style={{ marginBottom: 44 }}>
            <h2 style={{ fontSize: 34 }}>{mes}</h2>
            <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 16, scrollSnapType: 'x mandatory' }}>
              {visibles.filter(p => p.mes === mes).map(p => (
                <article key={p.url} style={{ flex: '0 0 320px', scrollSnapAlign: 'start', background: '#1C1306', borderRadius: 20, padding: 28 }}>
                  <p style={{ color: '#FFB4A6', margin: '0 0 8px' }}>{p.fecha} · {p.red} · {p.tema}</p>
                  <h3 style={{ fontSize: 26, lineHeight: 1.2, margin: '0 0 12px' }}>{p.titulo}</h3>
                  <p style={{ lineHeight: 1.6 }}>{p.texto}</p>
                  <a href={p.url} style={{ color: '#E8B34B' }}>Ver publicación</a>
                </article>
              ))}
            </div>
          </section>
        ))}
        {visibles.length === 0 && <p>Sin piezas con ese filtro todavía.</p>}
        <section style={{ background: '#1C1306', borderRadius: 20, padding: 32 }}>
          <h2 style={{ fontSize: 34, marginTop: 0 }}>Cadencias por sección</h2>
          {cadencias.map(([s, c, d]) => <p key={s} style={{ lineHeight: 1.6 }}><strong>{s}:</strong> {c}. {d}</p>)}
          <p style={{ fontSize: 15 }}>Contenido divulgativo y de cocina. Sin diagnósticos ni promesas. Siempre con tu médico.</p>
          <a href="/" style={{ color: '#E8B34B' }}>Volver a Quantum Holistic</a>
        </section>
      </div>
    </main>
  );
}
