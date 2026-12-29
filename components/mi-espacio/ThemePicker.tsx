'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase-client';

export type TemaEspacio = 'romantico' | 'joven' | 'claro';

const TEMAS: { id: TemaEspacio; nombre: string; texto: string; colores: string[] }[] = [
  {
    id: 'romantico', nombre: 'Romántico',
    texto: 'Flores, calma y letra grande y clara para leer sin esfuerzo.',
    colores: ['#FFF7EE', '#8A2F45', '#C98A2D'],
  },
  {
    id: 'joven', nombre: 'Joven',
    texto: 'Verde vivo, dorado y un punto fantasioso. Moderno y cuidado.',
    colores: ['#10231A', '#FFC857', '#7FE3B1'],
  },
  {
    id: 'claro', nombre: 'Claro',
    texto: 'Con onda y sin cacao: todo claro, directo y fácil de seguir.',
    colores: ['#F7F6F2', '#2B3A2C', '#C98A2D'],
  },
];

const CLAVE = 'qh-mi-espacio-tema';
const esTema = (v: string | null): v is TemaEspacio =>
  v === 'romantico' || v === 'joven' || v === 'claro';

// Cada persona elige su tema, como quien crea su propia web: su momento
// de decir. Lista cerrada de tres para cuidar la integridad Quantum.
// Se guarda en este teléfono al momento y, si hay sesión y la migración
// está aplicada, también en su espacio (RPC set_my_theme). Si la
// migración aún no está, no se finge: queda guardado en el teléfono.
export default function ThemePicker({ inicial = 'claro', conSesion = false }: {
  inicial?: TemaEspacio; conSesion?: boolean;
}) {
  const [tema, setTema] = useState<TemaEspacio>(inicial);

  useEffect(() => {
    let guardado: string | null = null;
    try { guardado = window.localStorage.getItem(CLAVE); } catch { /* sin almacenamiento */ }
    const elegido = esTema(guardado) ? guardado : inicial;
    setTema(elegido);
    document.querySelector('.qh-espacio')?.setAttribute('data-tema', elegido);
  }, [inicial]);

  const elegir = (nuevo: TemaEspacio) => {
    setTema(nuevo);
    document.querySelector('.qh-espacio')?.setAttribute('data-tema', nuevo);
    try { window.localStorage.setItem(CLAVE, nuevo); } catch { /* sin almacenamiento */ }
    if (conSesion) {
      // Best-effort: si la migración del tema aún no está aplicada,
      // la elección sigue guardada en este teléfono.
      void supabase.rpc('set_my_theme', { p_theme: nuevo }).then(() => undefined, () => undefined);
    }
  };

  return (
    <div>
      <h2 style={{ margin: '40px 0 6px', fontSize: 30, lineHeight: 1.2 }}>Elige tu tema</h2>
      <p style={{ margin: '0 0 4px', fontSize: 17.5, lineHeight: 1.65, color: 'var(--me-muted)', maxWidth: 720 }}>
        Este espacio es tuyo. Ponle tu toque: elige cómo quieres verlo y
        se queda así para ti. Puedes cambiarlo cuando quieras.
      </p>
      <div className="me-temas" role="radiogroup" aria-label="Tema de tu espacio">
        {TEMAS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={tema === t.id}
            className="me-tema"
            onClick={() => elegir(t.id)}
          >
            <span className="muestra" aria-hidden="true">
              {t.colores.map((c) => <i key={c} style={{ background: c }} />)}
            </span>
            <strong>{t.nombre}{tema === t.id ? ' · el tuyo' : ''}</strong>
            <small>{t.texto}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
