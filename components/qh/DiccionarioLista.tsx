'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Foto from './Foto';
import LienzoPlantas from './LienzoPlantas';
import type { CanvasHandle } from './LienzoPlantas';
import ListaNombres from './ListaNombres';

export interface PlantaLista { slug: string; nombre: string; latin: string | null; cat: string | null; imagen: string | null; completa: boolean }

const FILTROS = ['Todas', 'Maestras', 'Mágicas', 'Sagradas'] as const;
const sinAcentos = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function DiccionarioLista({ plantas }: { plantas: PlantaLista[] }) {
  const [cat, setCat] = useState<(typeof FILTROS)[number]>('Todas');
  const [q, setQ] = useState('');
  // Diccionario v2 sobre main: lienzo infinito (por defecto) o tarjetas; buscador y filtros mandan en ambas vistas.
  const [vista, setVista] = useState<'lienzo' | 'tarjetas'>('lienzo');
  const lienzoRef = useRef<CanvasHandle>(null);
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

      <section style={{ background: '#2A2342', padding: '0 64px 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div role="group" aria-label="Vista del diccionario" style={{ display: 'flex', gap: 16 }}>
            {(['lienzo', 'tarjetas'] as const).map((v) => (
              <button key={v} type="button" onClick={() => setVista(v)} aria-pressed={vista === v} className="cut btn"
                style={{ font: 'inherit', fontWeight: 600, fontSize: 16, padding: '12px 24px', border: 'none', background: vista === v ? '#FF8A75' : '#310D4F', color: vista === v ? '#1C1306' : '#F6EFE4' }}>
                {v === 'lienzo' ? 'Ver como mosaico' : 'Ver como lista'}
              </button>
            ))}
          </div>
          {vista === 'lienzo' && (
            <div role="group" aria-label="Zoom del lienzo" style={{ display: 'flex', gap: 8 }}>
              <button type="button" onClick={() => lienzoRef.current?.zoomOut()} aria-label="Reducir zoom"
                style={{ font: 'inherit', fontSize: 20, width: 48, height: 48, borderRadius: 999, border: '2px solid #5b4f7a', background: '#1C1306', color: '#F6EFE4', cursor: 'pointer' }}>−</button>
              <button type="button" onClick={() => lienzoRef.current?.zoomIn()} aria-label="Aumentar zoom"
                style={{ font: 'inherit', fontSize: 20, width: 48, height: 48, borderRadius: 999, border: '2px solid #5b4f7a', background: '#1C1306', color: '#F6EFE4', cursor: 'pointer' }}>+</button>
            </div>
          )}
        </div>
        <p aria-live="polite" style={{ margin: '16px 0 0', color: '#D9CDB4' }}>{lista.length} {lista.length === 1 ? 'planta' : 'plantas'}{vista === 'lienzo' ? ' · arrastra el lienzo para explorar' : ''}</p>
      </section>

      {vista === 'lienzo' && lista.some((p) => p.imagen) && (
        <section style={{ background: '#2A2342', padding: '0 0 32px' }} aria-label="Lienzo de plantas">
          <LienzoPlantas ref={lienzoRef} plants={lista.filter((p) => p.imagen)} />
        </section>
      )}

      {vista === 'tarjetas' && (
      <section style={{ padding: 64 }}>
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
      </section>
      )}

      {lista.length === 0 && (
        <section style={{ padding: '0 64px 64px' }}>
          <p style={{ margin: 0, fontSize: 19, color: '#D9CDB4' }}>No hay plantas con ese nombre todavía.</p>
        </section>
      )}

      {lista.length > 0 && (
        <section style={{ background: '#2A2342', padding: '48px 64px 64px' }}>
          <ListaNombres plants={lista} />
        </section>
      )}
    </>
  );
}
