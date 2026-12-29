import { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/lib/config';
import styles from '../legal/layout.module.css';

export const metadata: Metadata = {
  title: 'Términos y Condiciones',
  description: 'Condiciones de uso del servicio Quantum Holistic.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/terminos' },
  openGraph: {
    title: 'Términos y Condiciones',
    description: 'Condiciones de uso del servicio Quantum Holistic.',
    url: '/terminos',
  },
};

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`container ${styles.inner}`}>
          <header className={styles.header}>
            <p className={styles.label}>Legal</p>
            <h1 className={styles.title}>Términos y Condiciones</h1>
            <p className={styles.updated}>Última actualización: diciembre 2026</p>
          </header>

          <div className={styles.content}>
            <h2>1. Aceptación</h2>
            <p>
              Al acceder a quantum-holistic.com aceptas estos Términos y Condiciones. Si no estás de acuerdo con alguna parte, te pedimos que no uses el sitio.
            </p>

            <h2>2. El servicio</h2>
            <p>
              Quantum Holistic es un espacio de cocina medicinal y plantas, desde Vilanova i la Geltrú (Garraf), España. Hoy incluye:
            </p>
            <ul>
              <li><strong>Contenido abierto y gratuito:</strong> diccionario de plantas medicinales y blog.</li>
              <li><strong>Quantum Pro (próximamente):</strong> todavía no está abierto. Puedes apuntarte a la lista de espera por correo, sin cobro y sin compromiso.</li>
            </ul>

            <h2>3. Naturaleza del servicio — aviso importante</h2>
            <p>
              El contenido de Quantum Holistic tiene <strong>carácter informativo y educativo</strong>. No constituye asesoramiento médico, diagnóstico ni tratamiento de ninguna enfermedad o condición de salud.
            </p>
            <p>
              Consulta siempre a un profesional sanitario cualificado antes de realizar cambios significativos en tu dieta, especialmente si tienes condiciones médicas preexistentes, estás embarazada, en período de lactancia o tomas medicación.
            </p>

            <h2>4. Lista de espera, sin cobro</h2>
            <p>
              Ahora mismo no se cobra nada en esta web: no hay suscripción abierta ni pago en línea. Apuntarte a la lista de espera es gratuito y no te compromete a nada; solo nos permite avisarte por correo cuando algo abra. Si en el futuro se ofrece un servicio de pago, sus condiciones se publicarán antes de que puedas contratarlo, y nada se te cobrará sin tu aceptación expresa.
            </p>
            <p>
              Para salir de la lista de espera, escríbenos a{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> y te retiramos.
            </p>

            <h2>5. Uso aceptable</h2>
            <p>Al usar el servicio, te comprometes a:</p>
            <ul>
              <li>No hacer un uso que dañe el sitio o a otras personas que lo visitan.</li>
              <li>No reproducir ni distribuir el contenido personalizado sin autorización expresa.</li>
              <li>No usar el servicio para fines ilegales, fraudulentos o que perjudiquen a otros usuarios.</li>
            </ul>

            <h2>6. Propiedad intelectual</h2>
            <p>
              Todo el contenido de Quantum Holistic — textos, diseño, código, protocolos, recetas y materiales descargables — es propiedad de Quantum Holistic o de sus licenciantes. El contenido generado para ti de forma personalizada es de uso exclusivo tuyo. Queda prohibida su reproducción pública o comercial sin autorización.
            </p>

            <h2>7. Limitación de responsabilidad</h2>
            <p>
              Quantum Holistic no será responsable de daños directos, indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso del servicio, en la medida en que la ley aplicable lo permita.
            </p>
            <p>
            </p>

            <h2>8. Modificaciones del servicio</h2>
            <p>
              Podemos modificar o discontinuar partes del sitio con un preaviso razonable. Si cambia algo importante para las personas de la lista de espera, lo avisaremos por correo.
            </p>

            <h2>9. Ley aplicable</h2>
            <p>
              Estos términos se rigen por la legislación española. Si eres consumidor, cualquier disputa se resolverá ante los juzgados y tribunales de tu domicilio, como establece la normativa de protección de los consumidores.
            </p>

            <h2>10. Contacto</h2>
            <p>
              Para cualquier consulta sobre estos términos:{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>

            <Link href="/" className={styles.back}>← Volver al inicio</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
