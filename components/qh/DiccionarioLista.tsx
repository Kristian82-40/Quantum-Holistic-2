'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Foto from './Foto';

export interface PlantaLista { slug: string; nombre: string; latin: string | null; cat: string | null; imagen: string | null; completa: boolean }

const FILTROS = ['Todas', 'Maestras', 'Mágicas', 'Sagradas'] as const;
const sinAcentos = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function DiccionarioLista({ plantas }: { plantas: PlantaLista[] }) {
  const [cat, setCat] = useState<(typeof FILTROS)[number]>('Todas');
  const [q, setQ] = useState('');
  const lista = useMemo(() => {
    const b = sinAcentos(q.trim());
    return plantas.filter((p) => (cat === 'Todas' || p.cat === cat)
      && (!b || sinAcentos(p.nombre).includes(b) || sinAcentos(p.latin ?? '').includes(b)));
  }, [plantas, cat, q]);

  return (
    <>
      <section style={{ background: '#2A2342', padding: '56px 64px 64px' }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>Diccionario</p>
        <h1 style={{ margin: '0 0 16px', fontSize: 72, lineHeight: 1 }}>Plantas medicinales</h1>
        <p style={{ margin: '0 0 36px', fontSize: 19, lineHeight: 1.6, maxWidth: 620, color: '#E6DDF0' }}>Cada ficha muestra los rasgos para reconocer la planta sin dudas, sus usos y sus precauciones.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <label style={{ display: 'flex', flex: '1 1 320px', maxWidth: 460 }}>
            <span className="sr">Buscar planta</span>
            <input type="search" placeholder="Buscar por nombre o nombre latino" value={q} onChange={(e) => setQ(e.target.value)}
              style={{ flex: 1, font: 'inherit', fontSize: 17, padding: '14px 22px', borderRadius: 999, border: '2px solid #5b4f7a', background: '#1C1306', color: '#F6EFE4', minHeight: 24 }} />
          </label>
          <div role="group" aria-label="Filtrar por categoría" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {FILTROS.map((f) => (
              <button key={f} type="button" onClick={() => setCat(f)} aria-pressed={f === cat} className="cut btn"
                style={{ font: 'inherit', fontWeight: 600, fontSize: 16, padding: '12px 24px', border: 'none', background: f === cat ? '#FF8A75' : '#310D4F', color: f === cat ? '#1C1306' : '#F6EFE4' }}>{f}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: 64 }}>
        <p aria-live="polite" style={{ margin: '0 0 24px', color: '#D9CDB4' }}>{lista.length} {lista.length === 1 ? 'planta' : 'plantas'}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 28 }}>
          {lista.map((p) => (
            <Link key={p.slug} href={`/diccionario/${p.slug}`} className="pc" style={{ display: 'block', background: '#F6EFE4', color: '#1C1306', borderRadius: '20px 20px 20px 80px', overflow: 'hidden' }}>
              <Foto src={p.imagen} alt={p.nombre} style={{ height: 300, objectFit: 'contain' }} />
              <div style={{ padding: '16px 24px 28px' }}>
                {p.cat && <p style={{ margin: '0 0 4px', fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600, color: '#7a2a1c' }}>{p.cat}</p>}
                <p className="serif" style={{ margin: 0, fontSize: 26 }}>{p.nombre}</p>
                {p.latin && <p style={{ margin: '2px 0 0', fontStyle: 'italic', color: '#5b4a30' }}>{p.latin}</p>}
                {!p.completa && <p style={{ margin: '8px 0 0', fontSize: 13, color: '#7a6a50' }}>Ficha en preparación</p>}
              </div>
            </Link>
          ))}
        </div>
        {lista.length === 0 && <p style={{ margin: '24px 0', fontSize: 19, color: '#D9CDB4' }}>No hay plantas con ese nombre todavía.</p>}
      </section>
    </>
  );
}
