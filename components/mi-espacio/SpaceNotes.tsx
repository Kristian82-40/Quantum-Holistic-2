'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';

type Note = { id: string; body: string; created_at: string };

// Notas propias del proceso. Sin datos de salud ni análisis: hábitos,
// plantas, cocina, siguiente paso. Solo la persona dueña las ve (RLS).
export default function SpaceNotes({ userId, notes }: { userId: string; notes: Note[] }) {
  const router = useRouter();
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = body.trim().slice(0, 2000);
    if (!text) return;
    setLoading(true);
    setError('');
    const { error: err } = await supabase.from('space_notes').insert({ user_id: userId, body: text });
    setLoading(false);
    if (err) {
      setError('No se ha podido guardar la nota. Inténtalo de nuevo.');
      return;
    }
    setBody('');
    router.refresh();
  };

  const remove = async (id: string) => {
    const { error: err } = await supabase.from('space_notes').delete().eq('id', id);
    if (!err) router.refresh();
  };

  return (
    <div>
      <form onSubmit={add}>
        <label htmlFor="nota" style={{ display: 'block', fontSize: 15, marginBottom: 10, color: 'var(--me-text)' }}>
          Tu siguiente paso, en tus palabras
        </label>
        <textarea
          id="nota"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          rows={3}
          placeholder="Esta semana pruebo… / La planta que quiero conocer es…"
          style={{
            width: '100%', boxSizing: 'border-box', padding: '14px 16px', fontSize: 16, lineHeight: 1.55,
            background: 'var(--me-input)', color: 'var(--me-text)', border: '1px solid var(--me-border)', borderRadius: 4,
          }}
        />
        <p style={{ color: 'var(--me-muted)', fontSize: 14, lineHeight: 1.6, margin: '10px 0 14px' }}>
          No escribas datos de salud, diagnósticos ni análisis clínicos. Tu salud la llevas siempre con tu médico.
        </p>
        {error && <p style={{ color: 'var(--me-error)', fontSize: 15 }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="cut btn"
          style={{ background: 'var(--me-accent)', color: 'var(--me-accent-text)', padding: '12px 26px', border: 'none', cursor: 'pointer', fontSize: 15 }}
        >
          {loading ? '…' : 'Guardar nota'}
        </button>
      </form>

      {notes.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0 0', display: 'grid', gap: 14 }}>
          {notes.map((n) => (
            <li key={n.id} style={{ background: 'var(--me-surface)', border: '1px solid var(--me-border)', borderRadius: 6, padding: '16px 18px' }}>
              <p style={{ margin: '0 0 8px', fontSize: 16.5, lineHeight: 1.6, color: 'var(--me-text)', whiteSpace: 'pre-wrap' }}>{n.body}</p>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--me-muted)', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span>{new Date(n.created_at).toLocaleDateString('es-ES')}</span>
                <button
                  type="button"
                  onClick={() => remove(n.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--me-error)', cursor: 'pointer', fontSize: 13, padding: 0 }}
                >
                  Borrar nota
                </button>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
