'use client';

import { useState } from 'react';

const FILTROS = ['Todas', 'Herbolaria', 'Medicina china', 'Ayurveda', 'Nutrición'] as const;
// Maqueta: tarjetas con huecos hasta que haya terapeutas verificados. No se inventan nombres.
const HUECOS = ['Herbolaria', 'Medicina china', 'Ayurveda', 'Nutrición', 'Herbolaria', 'Ayurveda'];

export default function TerapeutasLista() {
  const [esp, setEsp] = useState<(typeof FILTROS)[number]>('Todas');
  const lista = HUECOS.filter((e) => esp === 'Todas' || e === esp);
  return (
    <>
      <section style={{ background: '#310D4F', padding: '56px 64px 64px' }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>Terapeutas</p>
        <h1 style={{ margin: '0 0 16px', fontSize: 72, lineHeight: 1 }}>Profesionales de confianza</h1>
        <p style={{ margin: '0 0 32px', fontSize: 19, lineHeight: 1.6, maxWidth: 640, color: '#EDE3F7' }}>Personas que trabajan con plantas, medicina tradicional china, Ayurveda y nutrición. Elige especialidad y contacta directamente.</p>
        <div role="group" aria-label="Filtrar por especialidad" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {FILTROS.map((f) => (
            <button key={f} type="button" onClick={() => setEsp(f)} aria-pressed={f === esp} className="cut btn"
              style={{ font: 'inherit', fontWeight: 600, fontSize: 16, padding: '12px 24px', border: 'none', background: f === esp ? '#FF8A75' : '#4A1B72', color: f === esp ? '#1C1306' : '#F6EFE4' }}>{f}</button>
          ))}
        </div>
      </section>
      <section style={{ background: '#2A2342', padding: 64 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 28 }}>
          {lista.map((e, i) => (
            <div key={`${e}-${i}`} className="tc cut" style={{ background: '#F6EFE4', color: '#1C1306', padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ width: 96, height: 96, borderRadius: '999px 999px 999px 16px', background: '#D9CDB4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#5b4a30' }}>[FOTO]</div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600, color: '#7a2a1c' }}>{e}</p>
                <p className="serif" style={{ margin: 0, fontSize: 26 }}>[Nombre del terapeuta]</p>
                <p style={{ margin: '4px 0 0', color: '#5b4a30' }}>[Ciudad] · [Online / presencial]</p>
              </div>
              <span className="cut btn" aria-disabled="true" style={{ alignSelf: 'flex-start', background: '#2A2342', color: '#F6EFE4', padding: '12px 22px', opacity: 0.7, cursor: 'default' }}>Contactar</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
