'use client';

import { useState } from 'react';
import Link from 'next/link';
import Foto from './Foto';

export interface PlantaHover { slug: string; nombre: string; latin: string | null; imagen: string | null }

// "Pasa el cursor, descubre la planta": la lista cambia la lámina de la derecha (ratón, toque o teclado).
export default function DiccionarioHover({ plantas }: { plantas: PlantaHover[] }) {
  const [sel, setSel] = useState(0);
  const actual = plantas[sel];
  if (!actual) return null;
  return (
    <>
      <div style={{ flex: '1 1 460px', minWidth: 0 }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>Diccionario</p>
        <h2 style={{ margin: '0 0 32px', fontSize: 52, lineHeight: 1.05 }}>Pasa el cursor, descubre la planta</h2>
        <div style={{ borderTop: '1px solid #4a3a22' }}>
          {plantas.map((p, i) => (
            <button key={p.slug} type="button" className="row" aria-pressed={i === sel}
              onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)}
              style={{ all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '18px 12px', borderBottom: '1px solid #4a3a22', cursor: 'pointer' }}>
              <span className="serif" style={{ fontSize: 30 }}>{p.nombre}</span>
              <span style={{ fontSize: 15, fontStyle: 'italic', color: '#D9CDB4' }}>{p.latin}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: '1 1 420px', minWidth: 0, display: 'flex', justifyContent: 'center' }}>
        <Link href={`/diccionario/${actual.slug}`} style={{ width: '100%', maxWidth: 520, background: '#F6EFE4', borderRadius: '24px 24px 24px 120px', padding: 24, display: 'block' }}>
          <Foto src={actual.imagen} alt={actual.nombre} className="alta" style={{ height: 580, objectFit: 'contain' }} />
          <p className="serif" style={{ margin: '12px 0 0', textAlign: 'center', fontSize: 26, color: '#1C1306' }}>
            {actual.nombre} {actual.latin && <span style={{ fontSize: 16, fontStyle: 'italic', color: '#5b4a30' }}>· {actual.latin}</span>}
          </p>
        </Link>
      </div>
    </>
  );
}
