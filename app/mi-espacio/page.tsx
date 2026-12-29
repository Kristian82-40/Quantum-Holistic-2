import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';

export const metadata: Metadata = {
  title: 'Mi espacio',
  description: 'Un pequeño espacio privado dentro de Quantum: tu proceso por etapas, tus plantas y recetas, seguimiento persona a persona. Acceso solo por invitación.',
  alternates: { canonical: '/mi-espacio' },
};

// Mi espacio: entrada pública de solicitud, sin login ni datos de salud.
// El espacio privado de cada persona se entrega en persona o por correo,
// solo por invitación tras un taller o desde Quantum Pro.
export default function MiEspacioPage() {
  return (
    <QhShell activa="mi-espacio">
      <section style={{ padding: '72px 64px 88px', maxWidth: 860 }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', fontWeight: 600, color: '#FF8A75' }}>
          Quantum Holistic
        </p>
        <h1 style={{ margin: '0 0 24px', fontSize: 64, lineHeight: 1.05 }}>Mi espacio</h1>
        <p style={{ margin: '0 0 20px', fontSize: 21, lineHeight: 1.65, color: '#E6DDF0' }}>
          Un lugar privado dentro de Quantum para tu proceso por etapas.
        </p>
        <p style={{ margin: '0 0 20px', fontSize: 19, lineHeight: 1.65, color: '#E6DDF0' }}>
          Aquí encuentras tus plantas, tus recetas y un seguimiento persona a persona, a tu ritmo.
        </p>
        <p style={{ margin: '0 0 20px', fontSize: 19, lineHeight: 1.65, color: '#E6DDF0' }}>
          El acceso es solo por invitación tras un taller o desde Quantum Pro.
        </p>
        <p style={{ margin: '0 0 20px', fontSize: 19, lineHeight: 1.65, color: '#E6DDF0' }}>
          Aquí no hay diagnósticos ni promesas: tu salud la llevas siempre con tu médico.
          Los análisis clínicos solo se contemplan en una segunda fase y con tu permiso expreso.
        </p>
        <p style={{ margin: '0 0 20px', fontSize: 19, lineHeight: 1.65, color: '#E6DDF0' }}>
          Dentro de tu espacio podrás guardar fotos de plantas y de los platos que vas comiendo.
          Te ayudamos a reconocerlas y a integrarlas en tus hábitos, siempre con la confirmación
          de Kristian antes de aconsejarte. Si hay duda, te lo decimos: no lo sé.
        </p>
        <p style={{ margin: '0 0 36px', fontSize: 19, lineHeight: 1.65, color: '#E6DDF0' }}>
          Nada se vende.
        </p>
        <a
          href="mailto:hola@quantum-holistic.com?subject=Mi%20espacio%20Quantum"
          className="cut btn"
          style={{ background: '#FF8A75', color: '#1C1306', padding: '16px 32px', display: 'inline-block' }}
        >
          Pedir mi acceso por correo
        </a>
        <p style={{ margin: '20px 0 0', fontSize: 16, lineHeight: 1.6, color: '#cfc6e0' }}>
          Pide tu acceso por correo; te lo entregamos en mano o te lo enviamos.
          No nos mandes datos de salud en ese correo.
        </p>
      </section>
    </QhShell>
  );
}
