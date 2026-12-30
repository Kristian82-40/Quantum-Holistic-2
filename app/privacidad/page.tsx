import { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/lib/config';
import styles from '../legal/layout.module.css';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Cómo Quantum Holistic recoge, usa y protege tus datos personales.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/privacidad' },
  openGraph: {
    title: 'Política de Privacidad',
    description: 'Cómo Quantum Holistic recoge, usa y protege tus datos personales.',
    url: '/privacidad',
  },
};

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={`container ${styles.inner}`}>
          <header className={styles.header}>
            <p className={styles.label}>Legal</p>
            <h1 className={styles.title}>Política de Privacidad</h1>
            <p className={styles.updated}>Última actualización: diciembre 2026</p>
          </header>

          <div className={styles.content}>
            <h2>1. Responsable del tratamiento</h2>
            <p>
              Quantum Holistic, gestionado por Kristian Troncoso, desde Vilanova i la Geltrú (Garraf), España.
              Contacto: <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>

            <h2>2. Datos que recogemos</h2>
            <p>Recogemos únicamente los datos necesarios para prestarte el servicio:</p>
            <ul>
              <li><strong>Correo electrónico y lo que nos escribas:</strong> cuando nos escribes a nuestro correo o te apuntas a la lista de espera. Lo usamos para responderte y, si nos lo pides, avisarte de novedades. La lista de espera es gratuita: no recogemos datos de pago.</li>
              <li><strong>Datos técnicos:</strong> dirección IP, tipo de navegador y páginas visitadas, recogidos automáticamente para el funcionamiento del sitio.</li>
              <li><strong>Mi espacio:</strong> si entras, guardamos tu correo de cuenta, el estado de tu espacio (en lista de espera o activado), el código de taller canjeado si lo usas, el tema que eliges y, solo cuando tu espacio está activado, las notas y fotos de plantas o platos que tú subas. El acceso es con enlace o código de un solo uso enviado a tu correo, sin contraseña. Mi espacio es solo para personas adultas. No es un servicio sanitario: no hacemos diagnósticos y no debes subir análisis clínicos ni datos de salud; tu salud la llevas siempre con tu médico.</li>
            </ul>

            <h2>3. Base legal del tratamiento</h2>
            <ul>
              <li><strong>Consentimiento:</strong> para responder a tu correo y enviarte avisos de la lista de espera o novedades (puedes retirar el consentimiento en cualquier momento escribiéndonos).</li>
              <li><strong>Interés legítimo:</strong> para el análisis técnico del rendimiento del servicio y la prevención del fraude.</li>
              <li><strong>Ejecución del servicio que pides:</strong> crear y mantener tu cuenta de Mi espacio, enviarte el enlace o código de acceso y activar tu espacio con el código de un taller.</li>
            </ul>

            <h2>4. Cómo usamos tus datos</h2>
            <ul>
              <li>Responder a tus mensajes y cuidar la lista de espera.</li>
              <li>Mejorar la calidad del servicio mediante análisis agregados y anónimos.</li>
              <li>Mantener tu Mi espacio: tu tema, tu etapa y, si está activado, tus notas y fotos para que Kristian pueda revisarlas a mano antes de aconsejarte. Sin código de taller no hay fotos ni acompañamiento.</li>
              <li>Cumplir con obligaciones legales.</li>
            </ul>

            <h2>5. Transferencias y terceros</h2>
            <ul>
              <li><strong>Supabase:</strong> base de datos del contenido del sitio (diccionario y blog) y, para Mi espacio, autenticación por correo (Supabase Auth) y almacenamiento privado de tu cuenta, tema, notas y fotos activadas.</li>
              <li><strong>Cloudflare Turnstile:</strong> captcha casi invisible en el acceso a Mi espacio, para distinguir personas de robots. Cloudflare trata datos técnicos de esa comprobación.</li>
              <li><strong>Resend:</strong> envío de correos del servicio. Consulta su política de privacidad en resend.com.</li>
              <li><strong>Vercel:</strong> alojamiento web y analítica de visitas (Vercel Analytics / Insights), agregada y sin cookies de seguimiento publicitario.</li>
            </ul>
            <p>No vendemos, alquilamos ni cedemos tus datos a terceros con fines comerciales.</p>

            <h2>6. Conservación de datos</h2>
            <p>
              Conservamos tu correo mientras estés en la lista de espera o mientras sea necesario para responderte. Tu Mi espacio se conserva mientras mantengas tu cuenta; puedes exportar tus datos desde tu espacio y pedir el borrado completo escribiéndonos, y te confirmaremos por correo cuando esté hecho. Puedes pedir en cualquier momento que eliminemos tus datos escribiendo a nuestro correo de contacto.
            </p>

            <h2>7. Tus derechos (RGPD)</h2>
            <ul>
              <li>Acceso a tus datos personales.</li>
              <li>Rectificación de datos inexactos.</li>
              <li>Supresión (&quot;derecho al olvido&quot;).</li>
              <li>Limitación del tratamiento.</li>
              <li>Portabilidad de datos.</li>
              <li>Oposición al tratamiento basado en interés legítimo.</li>
            </ul>
            <p>
              Para ejercer cualquiera de estos derechos, escríbenos a{' '}
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>. Responderemos en un plazo máximo de 30 días.
            </p>
            <p>
              Si consideras que el tratamiento de tus datos no es correcto, puedes presentar una reclamación ante la{' '}
              <strong>Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">aepd.es</a>.
            </p>

            <h2>8. Cookies</h2>
            <p>
              Consultá nuestra <Link href="/cookies">Política de Cookies</Link> para más información sobre el uso de cookies en este sitio.
            </p>

            <h2>9. Cambios en esta política</h2>
            <p>
              Podemos actualizar esta política ocasionalmente. Te notificaremos por email si los cambios son significativos. La fecha de &quot;última actualización&quot; al inicio de esta página indica cuándo fue revisada por última vez.
            </p>

            <Link href="/" className={styles.back}>← Volver al inicio</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
