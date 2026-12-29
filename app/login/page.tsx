'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import MagicLinkForm from '@/components/auth/MagicLinkForm';
import { safeNextPath } from '@/lib/auth-redirect';

function LoginForm() {
  const params = useSearchParams();
  const redirectPath = safeNextPath(params.get('redirect'));
  return <MagicLinkForm mode="login" redirectPath={redirectPath} />;
}

export default function LoginPage() {
  return (
    <main style={s.page}>
      <div style={s.card}>
        <p style={s.label}>Quantum Holistic</p>
        <h1 style={s.title}>Entrar a Mi espacio</h1>
        <p style={s.intro}>
          Te enviamos un código de un solo uso a tu correo. Sin descargar ninguna app: entra con el navegador que ya tienes, en iPhone o Android.
          Si es tu primera vez, se crea tu cuenta y tu Mi espacio vacío,
          en lista de espera de Quantum Pro.
        </p>
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
        <p style={s.footer}>
          <a href="/mi-espacio" style={s.link}>Qué es Mi espacio</a>
        </p>
      </div>
    </main>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)', padding: '24px' },
  card: { background: 'var(--bg-primary)', border: '1px solid var(--border)', padding: '56px 48px', maxWidth: '420px', width: '100%' },
  label: { fontFamily: 'var(--font-serif)', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: '32px' },
  title: { fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: '32px', color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.2 },
  intro: { fontSize: '14px', lineHeight: 1.65, color: 'var(--text-muted)', marginBottom: '32px' },
  footer: { textAlign: 'center', marginTop: '28px', fontSize: '13px', color: 'var(--text-muted)' },
  link: { color: 'var(--sage)', textDecoration: 'none' },
};
