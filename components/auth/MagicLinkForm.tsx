'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase-client';
import { safeNextPath } from '@/lib/auth-redirect';

type Props = {
  mode: 'login' | 'registro';
  redirectPath?: string;
};

// Enlace mágico de un solo uso. Al confirmarse el correo se crea la cuenta
// (si no existía) y Mi espacio vacío en lista de espera. Nadie elige rol:
// toda alta nace como persona usuaria; terapeuta/admin solo los asigna
// Kristian a mano en Supabase. La respuesta es siempre la misma, exista o
// no el correo, para no enumerar cuentas.
export default function MagicLinkForm({ mode, redirectPath = '/mi-espacio' }: Props) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [adult, setAdult] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adult) {
      setError('Mi espacio es solo para personas adultas. Marca la casilla para seguir.');
      return;
    }
    setLoading(true);
    setError('');

    const next = safeNextPath(redirectPath);
    const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

    // No se muestra el error de Supabase: la respuesta no debe revelar si
    // ese correo ya tenía cuenta o no.
    await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo,
        shouldCreateUser: true,
        ...(fullName.trim() ? { data: { full_name: fullName.trim() } } : {}),
      },
    });

    setSent(true);
    setLoading(false);
  };

  if (sent) {
    return (
      <div>
        <h2 style={{ ...s.title, fontSize: '26px' }}>Revisa tu correo</h2>
        <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
          Si ese correo puede recibir mensajes, te hemos enviado un enlace de un solo uso.
          Ábrelo para entrar: al confirmarlo se crea tu Mi espacio vacío, en lista de espera
          de Quantum Pro. Si no llega en unos minutos, mira en spam y vuelve a pedirlo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {mode === 'registro' && (
        <div style={s.field}>
          <label style={s.fieldLabel} htmlFor="ml-name">Nombre</label>
          <input
            id="ml-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={s.input}
            autoComplete="name"
          />
        </div>
      )}

      <div style={{ ...s.field, marginBottom: 20 }}>
        <label style={s.fieldLabel} htmlFor="ml-email">Email</label>
        <input
          id="ml-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={s.input}
          autoComplete="email"
        />
      </div>

      <label style={s.check}>
        <input
          type="checkbox"
          checked={adult}
          onChange={(e) => setAdult(e.target.checked)}
          required
        />
        <span>Soy una persona adulta. Entiendo que aquí no se mandan datos de salud ni análisis clínicos.</span>
      </label>

      {error && <p style={s.error}>{error}</p>}

      <button type="submit" disabled={loading} style={s.btn}>
        {loading ? '...' : 'Enviarme el enlace de acceso'}
      </button>
      <p style={s.note}>
        Sin contraseña. El enlace es de un solo uso y caduca pronto.
        Tu espacio se activa solo con el código de un taller.
      </p>
    </form>
  );
}

const s: Record<string, React.CSSProperties> = {
  title: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 300,
    color: 'var(--text-primary)',
    marginBottom: '24px',
    lineHeight: 1.2,
  },
  field: { marginBottom: '20px' },
  fieldLabel: {
    display: 'block',
    fontSize: '11px',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '12px 0',
    borderTop: 'none',
    borderLeft: 'none',
    borderRight: 'none',
    borderBottom: '1px solid var(--border)',
    background: 'none',
    outline: 'none',
    fontSize: '15px',
    color: 'var(--text-primary)',
    boxSizing: 'border-box',
    fontFamily: 'var(--font-sans)',
  },
  check: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-start',
    fontSize: '13px',
    lineHeight: 1.55,
    color: 'var(--text-muted)',
    marginBottom: '20px',
    cursor: 'pointer',
  },
  error: {
    color: '#c0392b',
    fontSize: '13px',
    marginBottom: '20px',
  },
  btn: {
    width: '100%',
    padding: '14px',
    background: 'var(--sage)',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--font-serif)',
    fontSize: '13px',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
  },
  note: {
    fontSize: '12.5px',
    lineHeight: 1.6,
    color: 'var(--text-muted)',
    marginTop: '16px',
    textAlign: 'center',
  },
};
