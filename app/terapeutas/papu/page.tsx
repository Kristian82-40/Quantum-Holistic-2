import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/lib/config';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Papu — Fundador',
  description: 'Eco-chef medicinal, especialista en MTC, Ayurveda y nutrición herborista. Fundador de Quantum Holistic.',
  alternates: { canonical: '/terapeutas/papu' },
  openGraph: {
    title: 'Papu — Fundador',
    description: 'Eco-chef medicinal, especialista en MTC, Ayurveda y nutrición herborista. Fundador de Quantum Holistic.',
    url: '/terapeutas/papu',
  },
  robots: { index: false, follow: true }, // directorio cerrado: fuera de buscadores hasta abrirlo con datos reales
};

const CONSULT_EMAIL_SUBJECT = encodeURIComponent('Lista de espera Quantum Holistic');
const CONSULT_EMAIL_BODY = encodeURIComponent(
  'Hola,\n\nMe gustaría apuntarme a la lista de espera.\n\nGracias.'
);

export default function TerapeutaPapuPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`container ${styles.inner}`}>
          <Link href="/terapeutas" className={styles.back}>← Volver al directorio</Link>

          <span className={styles.badge}>Fundador · Quantum Holistic</span>
          <h1 className={styles.name}>Papu</h1>
          <p className={styles.especialidad}>
            Eco-chef medicinal · Medicina Tradicional China · Ayurveda · Nutrición herborista
          </p>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>Enfoque</p>
            <p className={styles.body}>
              Cocina medicinal km0 y herbología aplicada, cuidando la mesa de cada día.
              Formación en Medicina Tradicional China y Ayurveda, con atención al ritmo
              estacional y a la cocina de proximidad.
            </p>
          </div>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>Áreas de trabajo</p>
            <div className={styles.tagList}>
              {['Nutrición km0', 'Herbología', 'MTC', 'Ayurveda', 'Cocina estacional'].map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>Lista de espera</p>
            <p className={styles.body}>
              Todavía no hay consultas abiertas. Puedes apuntarte a la lista de espera
              por correo, sin cobro y sin compromiso, y te avisamos cuando abramos.
            </p>
            <a
              className={styles.cta}
              href={`mailto:${SITE_CONFIG.email}?subject=${CONSULT_EMAIL_SUBJECT}&body=${CONSULT_EMAIL_BODY}`}
            >
              Apuntarme a la lista de espera
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
