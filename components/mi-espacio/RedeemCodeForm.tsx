'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Canje del código de taller. El código va en el cuerpo de la petición,
// nunca en la URL, y se borra del campo al enviarlo. Activación automática:
// sin revisión manual; solo las fotos las revisa Kristian antes de aconsejar.
export default function RedeemCodeForm() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const value = code;
    setCode('');
    try {
      const res = await fetch('/api/mi-espacio/canjear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: value }),
      });
      if (!res.ok) {
        setError('Ese código no se ha podido canjear. Revisa que esté bien copiado y que no hayan pasado 30 días desde el taller.');
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError('No se ha podido canjear ahora. Inténtalo de nuevo en unos minutos.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 24, maxWidth: 520 }}>
      <label htmlFor="codigo-taller" style={{ display: 'block', fontSize: 15, marginBottom: 10, color: 'var(--me-text)' }}>
        Código de taller
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <input
          id="codigo-taller"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
          autoComplete="off"
          autoCapitalize="characters"
          placeholder="QH-XXXX-XXXX-XXXX"
          style={{
            flex: '1 1 240px', padding: '14px 16px', fontSize: 17, letterSpacing: '.08em',
            background: 'var(--me-input)', color: 'var(--me-text)', border: '1px solid var(--me-border)', borderRadius: 4,
          }}
        />
        <button
          type="submit"
          disabled={loading}
          className="cut btn"
          style={{ background: 'var(--me-accent)', color: 'var(--me-accent-text)', padding: '14px 28px', border: 'none', cursor: 'pointer', fontSize: 16 }}
        >
          {loading ? '…' : 'Activar mi espacio'}
        </button>
      </div>
      {error && <p style={{ color: 'var(--me-error)', fontSize: 15, lineHeight: 1.6, marginTop: 14 }}>{error}</p>}
      <p style={{ color: 'var(--me-muted)', fontSize: 14.5, lineHeight: 1.6, marginTop: 14 }}>
        El código se entrega en sala o en el correo posterior al taller y caduca a los 30 días.
        La activación es automática al canjearlo.
      </p>
    </form>
  );
}
