import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/lib/config';
import styles from './layout.module.css';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Aviso legal de Quantum Holistic, cocina medicinal y plantas desde Vilanova i la Geltrú.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/legal' },
  openGraph: {
    title: 'Aviso legal',
    description: 'Aviso legal de Quantum Holistic.',
    url: '/legal',
  },
};

export default function LegalPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`container ${styles.inner}`}>
          <header className={styles.header}>
            <p className={styles.label}>Legal</p>
            <h1 className={styles.title}>Aviso legal</h1>
            <p className={styles.updated}>Última actualización: diciembre 2026</p>
          </header>

          <div className={styles.content}>
            <h2>Quiénes somos</h2>
            <p>
              Quantum Holistic es un espacio de cocina medicinal y plantas, gestionado por
              Kristian Troncoso desde Vilanova i la Geltrú (Garraf), España. Te estamos cuidando:
              plantas, cocina de temporada y tradición, sin promesas.
            </p>
            <p>
              Contacto:{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>

            <h2>Sin cobro en esta web</h2>
            <p>
              Ahora mismo no se vende ni se cobra nada en quantum-holistic.com. La lista de
              espera es gratuita y sin compromiso. Si en el futuro se ofrece un servicio de
              pago, sus condiciones se publicarán antes de que puedas contratarlo.
            </p>

            <h2>Contenido informativo</h2>
            <p>
              El contenido de este sitio tiene carácter informativo y educativo. No constituye
              asesoramiento médico, diagnóstico ni tratamiento. Consulta siempre a un
              profesional sanitario cualificado, especialmente si tomas medicación, estás
              embarazada o en período de lactancia.
            </p>

            <h2>Propiedad intelectual</h2>
            <p>
              Los textos, imágenes y materiales de Quantum Holistic son propiedad de Quantum
              Holistic o de sus licenciantes. No se pueden reproducir con fines comerciales
              sin autorización.
            </p>

            <h2>Más información</h2>
            <ul>
              <li><Link href="/privacidad">Política de privacidad</Link></li>
              <li><Link href="/terminos">Términos y condiciones</Link></li>
              <li><Link href="/cookies">Política de cookies</Link></li>
            </ul>

            <Link href="/" className={styles.back}>← Volver al inicio</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
