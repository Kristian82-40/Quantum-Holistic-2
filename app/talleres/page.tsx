import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import Foto from '@/components/qh/Foto';
import FormularioMaqueta from '@/components/qh/FormularioMaqueta';
import { getPlantaWeb } from '@/lib/plantas-web';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Talleres en directo',
  description: 'Introducción a la Cocina Medicinal, online y en directo, y talleres presenciales en Vilanova i la Geltrú.',
  alternates: { canonical: '/talleres' },
};

const etiqueta = { margin: '0 0 6px', fontSize: 13, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600 } as const;
const campo = { font: 'inherit', padding: '14px 18px', borderRadius: 14, border: '2px solid #5b4f7a', background: '#1C1306', color: '#F6EFE4' } as const;

// Talleres (docs/diseno-web-4-dic/Talleres.dc.html). Precio y fechas quedan como hueco hasta que Kristian los dé.
// El formulario es solo maqueta: no envía datos (falta el aviso de privacidad).
export default async function TalleresPage() {
  const jengibre = await getPlantaWeb('jengibre');
  return (
    <QhShell activa="talleres">
      <section style={{ padding: '56px 64px 72px', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 480px', minWidth: 0 }}>
          <p style={{ ...etiqueta, margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', color: '#FF8A75' }}>Talleres en directo</p>
          <h1 style={{ margin: '0 0 20px', fontSize: 72, lineHeight: 1 }}>Introducción a la Cocina Medicinal</h1>
          <p style={{ margin: '0 0 32px', fontSize: 20, lineHeight: 1.6, maxWidth: 560, color: '#E6DDF0' }}>Prepararnos para el invierno: cocina para mineralizar, descongestionar y desinflamar. Ayurveda, medicina china y cocina energética, siempre con mucho sabor.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <a href="#plaza" className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '16px 32px' }}>Reservar plaza</a>
            <a href="#presencial" className="cut btn" style={{ border: '2px solid #F6EFE4', padding: '14px 30px' }}>Taller presencial</a>
          </div>
        </div>
        <div style={{ flex: '1 1 400px', minWidth: 0, background: '#F6EFE4', borderRadius: '24px 24px 24px 140px', overflow: 'hidden', maxWidth: 520 }}>
          <Foto src={jengibre?.imagen} alt="Jengibre" className="alta" style={{ height: 460, objectFit: 'cover' }} />
        </div>
      </section>

      <section style={{ background: '#310D4F', padding: '72px 64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 20 }}>
          {[['Formato', 'Online, en directo'], ['Duración', '4 sesiones, una por semana'], ['Incluye', 'Grabación de cada clase']].map(([t, d]) => (
            <div key={t} className="cut" style={{ background: '#4A1B72', padding: 28 }}>
              <p style={{ ...etiqueta, color: '#FFB4A6' }}>{t}</p><p className="serif" style={{ margin: 0, fontSize: 26 }}>{d}</p>
            </div>
          ))}
          <div className="cut" style={{ background: '#FF8A75', color: '#1C1306', padding: 28 }}>
            <p style={etiqueta}>Precio</p><p className="serif" style={{ margin: 0, fontSize: 26 }}>[PRECIO] € · 10 primeras plazas gratis</p>
          </div>
        </div>
      </section>

      <section style={{ background: '#7E7041', color: '#17120A', padding: '80px 64px' }}>
        <h2 style={{ margin: '0 0 36px', fontSize: 48 }}>Las cuatro sesiones</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="cut" style={{ background: '#F6EFE4', padding: 30 }}>
              <p className="serif" style={{ margin: '0 0 8px', fontSize: 40, color: '#B23A27' }}>{n}</p>
              <p style={{ margin: '0 0 6px', fontWeight: 600 }}>[FECHA]</p>
              <p className="serif" style={{ margin: 0, fontSize: 22 }}>[Tema de la sesión]</p>
            </div>
          ))}
        </div>
      </section>

      <section id="presencial" style={{ background: '#1C1306', padding: '80px 64px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'stretch' }}>
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <p style={{ ...etiqueta, margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', color: '#FF8A75' }}>Presencial · Vilanova i la Geltrú</p>
            <h2 style={{ margin: '0 0 16px', fontSize: 48 }}>La farmaciola de l&apos;hort</h2>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: '#E8DDC8' }}>Remedios de huerta para casa: maceraciones, jarabes y aceites, explicados paso a paso.</p>
          </div>
          <div className="cut" style={{ flex: '1 1 340px', minWidth: 0, background: '#564A48', padding: 36, fontSize: 18, lineHeight: 1.8 }}>
            <p style={{ margin: 0 }}><strong>Dónde:</strong> Casa del Mar, con Estudi 6</p>
            <p style={{ margin: 0 }}><strong>Cuándo:</strong> miércoles, 18:00 a 19:30</p>
            <p style={{ margin: 0 }}><strong>Última sesión:</strong> 9 de diciembre</p>
          </div>
        </div>
      </section>

      <section id="plaza" style={{ background: '#2A2342', padding: '80px 64px' }}>
        <FormularioMaqueta titulo="Reserva tu plaza" boton="Quiero mi plaza">
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Nombre<input type="text" name="nombre" autoComplete="name" style={campo} /></label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Correo electrónico<input type="email" name="correo" autoComplete="email" style={campo} /></label>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.5, color: '#E6DDF0' }}><input type="checkbox" style={{ width: 20, height: 20, marginTop: 2 }} />Acepto la política de privacidad y recibir información del taller.</label>
        </FormularioMaqueta>
        <p style={{ maxWidth: 640, margin: '18px 0 0', fontSize: 14, color: '#cfc6e0' }}>Contenido divulgativo y de cocina. No sustituye la consulta con un profesional sanitario.</p>
      </section>
    </QhShell>
  );
}
