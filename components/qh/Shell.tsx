import Link from 'next/link';
import { fraunces, inter } from './fonts';
import { SITE_CONFIG } from '@/lib/config';
import './qh.css';

type Seccion = 'diccionario' | 'blog' | 'terapeutas' | 'talleres' | 'mi-espacio' | null;

const NAV: { id: Exclude<Seccion, null> | 'elaboracion'; label: string; href: string }[] = [
  { id: 'diccionario', label: 'Diccionario', href: '/diccionario' },
  { id: 'elaboracion', label: 'Elaboración', href: '/#proceso' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'terapeutas', label: 'Terapeutas', href: '/terapeutas' },
  { id: 'talleres', label: 'Talleres', href: '/talleres' },
  { id: 'mi-espacio', label: 'Mi espacio', href: '/mi-espacio' },
];

export function QhHeader({ activa = null, cta = false }: { activa?: Seccion; cta?: boolean }) {
  return (
    <header style={{ background: '#2B3A2C', color: '#F6EFE4', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: '20px 64px' }}>
      <Link href="/" className="serif" style={{ fontSize: 24, fontWeight: 600, color: '#F6EFE4' }}>Quantum Holistic</Link>
      <nav className="nav" aria-label="Navegación principal" style={{ display: 'flex', flexWrap: 'wrap', gap: 28, fontSize: 16, fontWeight: 500 }}>
        {NAV.map((n) => (
          <Link key={n.id} href={n.href} aria-current={n.id === activa ? 'page' : undefined}
            style={n.id === activa ? { color: '#E8B34B' } : undefined}>{n.label}</Link>
        ))}
      </nav>
      {cta && (
        <Link href="/diccionario" className="cut btn" style={{ background: '#C98A2D', color: '#1C1306', padding: '12px 24px' }}>Entrar al diccionario</Link>
      )}
    </header>
  );
}

// Pie: solo iconos de redes. Las que aún no tienen dirección quedan sin enlace (no se inventan).
const REDES: { label: string; href: string | null; icono: React.ReactNode }[] = [
  { label: 'Instagram', href: SITE_CONFIG.social.instagram, icono: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></> },
  { label: 'YouTube', href: SITE_CONFIG.social.youtube, icono: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" /></> },
  { label: 'Pinterest', href: null, icono: <><circle cx="12" cy="12" r="9" /><path d="M11 8c3-1 5 1 4 4s-3 3-4 2M11 10l-2 10" /></> },
  { label: 'Podcast', href: null, icono: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></> },
  { label: 'Talleres en directo', href: '/talleres', icono: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></> },
];

export function QhFooter() {
  return (
    <footer style={{ background: '#1E2A20', color: '#F6EFE4', padding: '48px 64px', display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" className="serif" style={{ fontSize: 22, color: '#F6EFE4' }}>Quantum Holistic</Link>
      <nav aria-label="Legal" style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 15 }}>
        <Link href="/privacidad">Privacidad</Link>
        <Link href="/cookies">Cookies</Link>
        <Link href="/legal">Aviso legal</Link>
        <Link href="/terminos">Términos</Link>
      </nav>
      <nav aria-label="Redes" style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        {REDES.map((r) => {
          const svg = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{r.icono}</svg>;
          if (!r.href) return <span key={r.label} className="ico" role="img" aria-label={`${r.label} (próximamente)`} title={`${r.label}: próximamente`} style={{ opacity: 0.55 }}>{svg}</span>;
          const externo = r.href.startsWith('http');
          return <a key={r.label} href={r.href} className="ico" aria-label={r.label} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{svg}</a>;
        })}
      </nav>
    </footer>
  );
}

export default function QhShell({ children, activa = null, cta = false, fondo = '#2B3A2C', color }: {
  children: React.ReactNode; activa?: Seccion; cta?: boolean; fondo?: string; color?: string;
}) {
  return (
    <div className={`qh ${fraunces.variable} ${inter.variable}`} style={{ background: fondo, ...(color ? { color } : {}) }}>
      <QhHeader activa={activa} cta={cta} />
      <main>{children}</main>
      <QhFooter />
    </div>
  );
}
