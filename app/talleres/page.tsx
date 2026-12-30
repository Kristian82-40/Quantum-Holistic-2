import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import FormularioMaqueta from '@/components/qh/FormularioMaqueta';
import { getPlantaWeb } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Talleres presenciales',
  description: 'Talleres presenciales en Casa del Mar, Aula Mar, Vilanova i la Geltrú, con Estudi 6. Inscripción según Estudi 6.',
  alternates: { canonical: '/talleres' },
  robots: { index: false, follow: true },
};

const etiqueta = { margin: '0 0 6px', fontSize: 13, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600 } as const;
const campo = { font: 'inherit', padding: '14px 18px', borderRadius: 14, border: '2px solid #5b4f7a', background: '#1C1306', color: '#F6EFE4' } as const;

// Talleres presenciales Estudi 6. Inscripción según Estudi 6, sin enlace ni precio inventados.
export default async function TalleresPage() {
  const jengibre = await getPlantaWeb('jengibre');
  return (
    <QhShell activa="talleres">
      <section style={{ padding: '56px 64px 72px', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <p style={{ ...etiqueta, margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', color: '#FF8A75' }}>Talleres presenciales · Casa del Mar</p>
          <h1 style={{ margin: '0 0 20px', fontSize: 72, lineHeight: 1 }}>Talleres para aprender cuidando</h1>
          <p style={{ margin: '0 0 32px', fontSize: 20, lineHeight: 1.6, maxWidth: 560, color: '#E6DDF0' }}>Plantas, cocina y cultivo, en sala y con las manos. Dos talleres con Estudi 6 en febrero y marzo de 2027, en Casa del Mar, Aula Mar.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <a href="#presencial" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '16px 32px' }}>Ver los talleres</a>
            <a href="#presencial" className="cut btn" style={{ border: '2px solid #F6EFE4', padding: '14px 30px' }}>Taller presencial</a>
          </div>
        </div>
        <div style={{ flex: '1 1 400px', minWidth: 0, background: '#F6EFE4', borderRadius: '24px 24px 24px 140px', overflow: 'hidden', maxWidth: 520 }}>
          <Foto src={jengibre?.imagen} alt="Jengibre" className="alta" style={{ height: 460, objectFit: 'cover' }} />
        </div>
      </section>



      <section id="presencial" style={{ background: '#1C1306', padding: '80px 64px' }}>
        <p style={{ ...etiqueta, margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', color: '#FF8A75' }}>Presencial sí o sí · Casa del Mar · Aula Mar · Estudi 6</p>
        <h2 style={{ margin: '0 0 16px', fontSize: 48 }}>Dos talleres aprobados</h2>
        <p style={{ margin: '0 0 40px', fontSize: 19, lineHeight: 1.6, color: '#E8DDC8', maxWidth: 720 }}>Aprender cuidando: la planta, el cultivo y las manos. Sin prisas, con criterio y respeto por cada proceso. De momento estos talleres son presenciales, en Casa del Mar. Hoy hay que venir a la sala.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 28 }}>
          <article className="cut" style={{ background: '#564A48', padding: 36, fontSize: 18, lineHeight: 1.65 }}>
            {/* Cada taller nuevo lleva acuarela profesional adaptada: docs/talleres-imagenes.md */}
            <figure style={{ margin: '0 0 24px', padding: 10, background: '#F6EFE4', border: '1px solid #C9A86A', borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,.35)' }}><img src="/qh-img/alambique-acuarela" alt="Acuarela de un alambique antiguo de cobre con hierbas medicinales sobre una mesa de madera" width={800} height={989} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} /></figure>
            <p style={{ ...etiqueta, color: '#FFB4A6' }}>Febrero · Marzo 2027</p>
            <h3 style={{ margin: '0 0 16px', fontSize: 34, lineHeight: 1.15 }}>L&apos;alquímia dels sabors que nodreixen: maceracions i preparacions amb herbes medicinals</h3>
            <p>Un recorrido cuidado por las maceraciones y preparaciones con hierbas: observar la planta, elegir bien, respetar los tiempos y conservar con sentido.</p>
            <p>Aprenderemos a mirar antes de preparar. Qué parte se usa, cuándo, cómo se guarda y qué precauciones hay que tener.</p>
            <p><strong>Cuándo:</strong> miércoles, del 17 de febrero al 17 de marzo de 2027, de 18:00 a 20:00.</p>
            <p><strong>Formato:</strong> 5 sesiones · 10 horas.</p>
            <p><strong>Dónde:</strong> Casa del Mar, Aula Mar, Vilanova i la Geltrú. Presencial.</p>
            <p style={{ fontSize: 15 }}>Contenido divulgativo y de cocina. Sin diagnósticos ni promesas. Cada planta tiene precauciones e interacciones: siempre con tu médico.</p>
          </article>
          <article className="cut" style={{ background: '#564A48', padding: 36, fontSize: 18, lineHeight: 1.65 }}>
            <figure style={{ margin: '0 0 24px', padding: 10, background: '#F6EFE4', border: '1px solid #C9A86A', borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,.35)' }}><img src="/qh-img/ia-cultius-acuarela" alt="Acuarela de romero y caléndula en un cajón de cultivo con un sensor de tierra y una tableta" width={800} height={872} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} /></figure>
            <p style={{ ...etiqueta, color: '#FFB4A6' }}>Febrero 2027</p>
            <h3 style={{ margin: '0 0 16px', fontSize: 34, lineHeight: 1.15 }}>Eines digitals i IA per millorar cultius</h3>
            <p>Herramientas digitales e inteligencia artificial al servicio del cultivo, sin perder el criterio de quien trabaja la tierra.</p>
            <p>Veremos cómo observar, ordenar información y planificar mejor, contrastando siempre lo digital con la realidad de cada huerto.</p>
            <p><strong>Cuándo:</strong> miércoles 3 y 10 de febrero de 2027, de 17:00 a 18:30.</p>
            <p><strong>Formato:</strong> 2 sesiones · 4 horas.</p>
            <p><strong>Dónde:</strong> Casa del Mar, Aula Mar, Vilanova i la Geltrú. Presencial.</p>
            <p style={{ fontSize: 15 }}>La tecnología ayuda a decidir. No sustituye la experiencia, la observación ni el conocimiento del lugar.</p>
          </article>
        </div>
        <div className="cut" style={{ background: '#2A2342', padding: 36, marginTop: 32, fontSize: 18, lineHeight: 1.65, color: '#F6EFE4' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 30 }}>Cómo entrar</h3>
          <p><strong>Inscripción según Estudi 6.</strong> La inscripción y las condiciones las gestiona Estudi 6.</p>
          <p><strong>Entrada abierta a Mi espacio:</strong> te registras una sola vez en <a href="/mi-espacio/" style={{ color: '#FFB4A6' }}>Mi espacio</a> y tu espacio queda creado. En la sala, con el código del taller, se activa tu acompañamiento. Un solo registro, y el taller presencial hace el resto.</p>
          <p style={{ marginBottom: 0 }}>Ven a Casa del Mar, Aula Mar. Lo demás lo cuidamos paso a paso.</p>
        </div>
      </section>

      <section id="plaza" style={{ background: '#2A2342', padding: '80px 64px' }}>
        <FormularioMaqueta titulo="Lista de espera" boton="Quiero que me aviséis">
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Nombre<input type="text" name="nombre" autoComplete="name" style={campo} /></label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Correo electrónico<input type="email" name="correo" autoComplete="email" style={campo} /></label>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.5, color: '#E6DDF0' }}><input type="checkbox" style={{ width: 20, height: 20, marginTop: 2 }} />Acepto la <a href="/privacidad" style={{ color: '#E8B34B' }}>política de privacidad</a> y recibir información del taller.</label>
        </FormularioMaqueta>
        <p style={{ maxWidth: 640, margin: '18px 0 0', fontSize: 14, color: '#cfc6e0' }}>Contenido divulgativo y de cocina. No sustituye la consulta con un profesional sanitario.</p>
      </section>
    </QhShell>
  );
}
