'use client';

import { useEffect, useRef, useState } from 'react';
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
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const turnstileRef = useRef<HTMLDivElement>(null);

  // Turnstile (Cloudflare, gratis): filtro anti-robots casi invisible.
  // Site key pública; la secret key vive solo en Supabase Auth, nunca aquí.
  // Hasta activar el secret en Supabase, el token viaja y no bloquea nada.
  useEffect(() => {
    const w = window as unknown as { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => void } };
    const render = () => {
      if (w.turnstile && turnstileRef.current && !turnstileRef.current.hasChildNodes()) {
        w.turnstile.render(turnstileRef.current, {
          sitekey: '0x4AAAAAAHIWN1NBRcOrFs7z',
          callback: (token: string) => setCaptchaToken(token),
          'expired-callback': () => setCaptchaToken(''),
          'error-callback': () => setCaptchaToken(''),
        });
      }
    };
    if (w.turnstile) { render(); return; }
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = render;
    document.head.appendChild(script);
  }, []);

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
        ...(captchaToken ? { captchaToken } : {}),
        ...(fullName.trim() ? { data: { full_name: fullName.trim() } } : {}),
      },
    });

    setSent(true);
    setLoading(false);
  };


  // Código de un solo uso del mismo correo: entrar sin salir de este
  // navegador (Safari, Chrome de Android o el que tenga), sin descargar
  // ninguna app. Supabase incluye el código {{ .Token }} en la plantilla
  // de correo junto al enlace; ver docs/mi-espacio.md.
  const handleCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = code.replace(/\D/g, '');
    if (token.length < 6) {
      setCodeError('Escribe el código completo que te llegó por correo.');
      return;
    }
    setVerifying(true);
    setCodeError('');
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token,
      type: 'email',
    });
    if (verifyError) {
      setVerifying(false);
      setCodeError('Ese código no vale o ya caducó. Pide uno nuevo y prueba otra vez.');
      return;
    }
    window.location.href = safeNextPath(redirectPath);
  };

  if (sent) {
    return (
      <div>
        <h2 style={{ ...s.title, fontSize: '26px' }}>Revisa tu correo</h2>
        <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
          Si ese correo puede recibir mensajes, te hemos enviado un código y un enlace de
          un solo uso. <strong>No necesitas descargar Chrome ni Google.</strong> Entra con
          el navegador que ya tienes, en iPhone o Android: escribe aquí el código del correo
          y entras sin salir de esta página. Al confirmarlo se crea tu Mi espacio vacío, en
          lista de espera de Quantum Pro.
        </p>
        <form onSubmit={handleCode} style={{ marginTop: '20px' }}>
          <div style={s.field}>
            <label style={s.fieldLabel} htmlFor="ml-code">Código del correo</label>
            <input
              id="ml-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              style={{ ...s.input, fontSize: '20px', letterSpacing: '0.3em', textAlign: 'center' }}
            />
          </div>
          {codeError && <p style={s.error} role="alert">{codeError}</p>}
          <button type="submit" disabled={verifying} style={s.btn}>
            {verifying ? '...' : 'Entrar con el código'}
          </button>
        </form>
        <p style={s.note}>
          ¿Prefieres el enlace? Ábrelo con tu navegador de siempre. Si tu correo te ofrece
          abrirlo con otra app y te pide descargarla, no hace falta: mantén pulsado el enlace,
          cópialo y pégalo en la barra de tu navegador. Si no llega en unos minutos, mira en
          spam y vuelve a pedirlo.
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

      <div ref={turnstileRef} style={{ marginBottom: '16px', minHeight: '65px' }} />

      <button type="submit" disabled={loading} style={s.btn}>
        {loading ? '...' : 'Enviarme el código de acceso'}
      </button>
      <p style={s.note}>
        Sin contraseña y sin descargar ninguna app: entra con el navegador que ya tienes, en iPhone o Android. El código es de un solo uso y caduca pronto.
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
