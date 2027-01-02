import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import TerapeutasLista from '@/components/qh/TerapeutasLista';
import FormularioMaqueta from '@/components/qh/FormularioMaqueta';

export const metadata: Metadata = {
  title: 'Terapeutas',
  description: 'Red de profesionales que trabajan con plantas, medicina tradicional china, Ayurveda y nutrición.',
  alternates: { canonical: '/terapeutas' },
  openGraph: { title: 'Terapeutas', description: 'Red de profesionales que trabajan con plantas y medicina tradicional.', url: '/terapeutas' },
  robots: { index: false, follow: true }, // maqueta con huecos hasta que haya terapeutas verificados
};

const campo = { font: 'inherit', padding: '14px 18px', borderRadius: 14, border: '2px solid #1C1306', background: '#F6EFE4', color: '#1C1306' } as const;

// Terapeutas (docs/diseno-web-4-dic/Terapeutas.dc.html). Maqueta: hoy no hay terapeutas verificados en profiles.
// Carrusel de áreas dentro del bloque existente (consejo 2027-01-02): tocar una
// tarjeta baja aquí y preselecciona «Área principal». Sin sección nueva.
export default function TerapeutasPage() {
  return (
    <QhShell activa="terapeutas" fondo="#310D4F">
      <TerapeutasLista />
      <section id="lista-espera-terapeutas" style={{ background: '#7E7041', color: '#17120A', padding: '80px 64px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: 44 }}>¿Eres terapeuta?</h2>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6 }}>Déjanos tu correo y te avisamos cuando abramos el directorio. Sin cobro y sin compromiso.</p>
        </div>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <FormularioMaqueta titulo="Lista de espera" boton="Quiero que me aviséis">
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Nombre<input type="text" name="nombre" autoComplete="name" style={campo} /></label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Correo electrónico<input type="email" name="correo" autoComplete="email" style={campo} /></label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 500 }}>Área principal (opcional)
              <select id="area-principal" name="area" defaultValue="" style={campo}>
                <option value="">Sin preferencia</option>
                <option value="descanso">Descanso</option>
                <option value="digestion">Digestión</option>
                <option value="calma">Calma y estrés cotidiano</option>
                <option value="energia">Energía y vitalidad</option>
                <option value="piel">Piel y cuidado</option>
                <option value="movimiento">Movimiento y cuerpo</option>
              </select>
            </label>
          </FormularioMaqueta>
        </div>
      </section>
    </QhShell>
  );
}
