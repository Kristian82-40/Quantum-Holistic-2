'use client';

import { useEffect, useRef, useState } from 'react';

// Directorio en preparación: todavía no hay terapeutas verificados que mostrar.
// No se inventan nombres, fotos ni ciudades. Carrusel de áreas de interés
// (consejo 2027-01-02): al tocar una tarjeta baja al formulario existente
// y preselecciona esa área. Sin promesas de diagnóstico ni tratamiento.
const AREAS = [
  { valor: 'descanso', es: 'Descanso', en: 'Rest' },
  { valor: 'digestion', es: 'Digestión', en: 'Digestion' },
  { valor: 'calma', es: 'Calma y estrés cotidiano', en: 'Calm and everyday stress' },
  { valor: 'energia', es: 'Energía y vitalidad', en: 'Energy and vitality' },
  { valor: 'piel', es: 'Piel y cuidado', en: 'Skin and care' },
  { valor: 'movimiento', es: 'Movimiento y cuerpo', en: 'Movement and body' },
] as const;

export default function TerapeutasLista() {
  const [idioma, setIdioma] = useState<'es' | 'en'>('es');
  const [activa, setActiva] = useState<string | null>(null);
  const pista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const alCambiar = (e: Event) => {
      const detalle = (e as CustomEvent).detail as { idioma?: 'es' | 'en' } | undefined;
      if (detalle?.idioma) setIdioma(detalle.idioma);
    };
    window.addEventListener('qh-controles', alCambiar);
    return () => window.removeEventListener('qh-controles', alCambiar);
  }, []);

  const elegir = (valor: string) => {
    setActiva(valor);
    const campo = document.getElementById('area-principal') as HTMLSelectElement | null;
    if (campo) campo.value = valor;
    document.getElementById('lista-espera-terapeutas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const desplazar = (direccion: 1 | -1) => {
    pista.current?.scrollBy({ left: direccion * 320, behavior: 'smooth' });
  };

  const en = idioma === 'en';

  return (
    <section style={{ background: '#310D4F', padding: '56px 64px 72px' }}>
      <style>{`
        .qh-areas-pista{scrollbar-width:none}
        .qh-areas-pista::-webkit-scrollbar{display:none}
        .qh-area-card{transition:transform .35s ease,border-color .35s ease}
        .qh-area-card:hover,.qh-area-card:focus-visible{transform:translateY(-6px)}
        @media (prefers-reduced-motion:reduce){.qh-area-card{transition:none}.qh-area-card:hover{transform:none}}
      `}</style>
      <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>{en ? 'Therapists' : 'Terapeutas'}</p>
      <h1 style={{ margin: '0 0 16px', fontSize: 72, lineHeight: 1 }}>{en ? 'We are caring for it' : 'Lo estamos cuidando'}</h1>
      <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, maxWidth: 640, color: '#EDE3F7' }}>
        {en
          ? 'The directory of professionals who work with plants, traditional Chinese medicine, Ayurveda and nutrition is not open yet. We will publish it when there are verified people, with their real details.'
          : 'El directorio de profesionales que trabajan con plantas, medicina tradicional china, Ayurveda y nutrición todavía no está abierto. Lo publicaremos cuando haya personas verificadas, con sus datos reales.'}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, margin: '44px 0 18px' }}>
        <p style={{ margin: 0, fontSize: 14, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>
          {en ? 'Explore by area of interest' : 'Explora por área de interés'}
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => desplazar(-1)} aria-label={en ? 'Previous areas' : 'Áreas anteriores'} style={{ font: 'inherit', width: 44, height: 44, borderRadius: '50%', border: '2px solid #EDE3F7', background: 'transparent', color: '#EDE3F7', cursor: 'pointer' }}>←</button>
          <button type="button" onClick={() => desplazar(1)} aria-label={en ? 'Next areas' : 'Áreas siguientes'} style={{ font: 'inherit', width: 44, height: 44, borderRadius: '50%', border: '2px solid #EDE3F7', background: 'transparent', color: '#EDE3F7', cursor: 'pointer' }}>→</button>
        </div>
      </div>

      <div ref={pista} className="qh-areas-pista" style={{ display: 'flex', gap: 18, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 8 }}>
        {AREAS.map((area) => (
          <button
            key={area.valor}
            type="button"
            className="qh-area-card"
            onClick={() => elegir(area.valor)}
            aria-pressed={activa === area.valor}
            style={{
              font: 'inherit', textAlign: 'left', cursor: 'pointer', scrollSnapAlign: 'start',
              flex: '0 0 min(300px, 82vw)', minHeight: 190, padding: 26, borderRadius: 20,
              background: '#F6EFE4', color: '#1C1306',
              border: activa === area.valor ? '3px solid #FF8A75' : '3px solid transparent',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}
          >
            <span aria-hidden="true" style={{ fontSize: 30, color: '#7E7041' }}>❧</span>
            <span style={{ fontSize: 28, lineHeight: 1.15, fontWeight: 600 }}>{en ? area.en : area.es}</span>
            <span style={{ fontSize: 16, lineHeight: 1.55, color: '#4A3B22' }}>
              {en ? 'Professionals who support habits and care in this area.' : 'Profesionales que acompañan hábitos y cuidado en esta área.'}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
