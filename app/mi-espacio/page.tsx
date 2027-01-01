import { Metadata } from 'next';
import QhShell from '@/components/qh/Shell';
import FormularioCorreo from '@/components/qh/FormularioCorreo';
import RedeemCodeForm from '@/components/mi-espacio/RedeemCodeForm';
import SpaceNotes from '@/components/mi-espacio/SpaceNotes';
import SpacePhotos from '@/components/mi-espacio/SpacePhotos';
import ThemePicker from '@/components/mi-espacio/ThemePicker';
import '@/components/mi-espacio/mi-espacio.css';
import { getMiEspacioState } from '@/lib/mi-espacio';

export const metadata: Metadata = {
  title: 'Mi espacio',
  description: 'Espacio privado de Quantum Holistic, solo por invitación tras un taller. Déjanos tu correo y te enviamos tu enlace personal.',
  alternates: { canonical: '/mi-espacio' },
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

const ETAPAS = [
  { id: 'inicio', label: 'Inicio', texto: 'Conocernos y ordenar la despensa.' },
  { id: 'plantas', label: 'Plantas', texto: 'Una planta cada vez, en su momento.' },
  { id: 'cocina', label: 'Cocina', texto: 'Recetas sencillas que se quedan en casa.' },
  { id: 'habitos', label: 'Hábitos', texto: 'Lo que se repite sin esfuerzo.' },
  { id: 'siguiente', label: 'Siguiente paso', texto: 'Cuando una cosa se ordena, aparece la siguiente.' },
];

// Mi espacio híbrido automático: al entrar con el enlace mágico se crea el
// espacio vacío (Quantum Pro, lista de espera). Se activa solo con código de
// taller (30 días). Sin código: sin fotos ni acompañamiento. La activación es
// automática; solo las fotos las revisa Kristian a mano antes de aconsejar.
export default async function MiEspacioPage() {
  const state = await getMiEspacioState();
  const nombre = state.profile?.full_name?.trim() || state.profile?.email || state.user?.email || '';

  return (
    <QhShell activa="mi-espacio" fondo="#2B3A2C">
      <section className="qh-espacio me-pagina" data-tema={state.user ? state.theme : 'claro'}>
        <div className="me-contenedor">
        <p style={kicker}>Quantum Holistic</p>
        <h1 style={{ margin: '0 0 24px', fontSize: 64, lineHeight: 1.05 }}>Mi espacio</h1>
        {state.user && <ThemePicker inicial={state.theme} conSesion />}

        {!state.user && (
          <div className="me-escaparate">
            <div className="me-hero me-entra-izquierda">
              <p style={lead}>Tu rincón privado dentro de Quantum.</p>
              <p style={body}>
                Mi espacio es solo por invitación. Primero recogemos tu correo en el taller
                y después te enviamos tu enlace personal. Sin descargar ninguna app.
              </p>
              <ol className="me-pasos">
                <li><strong>1. Tu correo.</strong> Lo dejamos anotado contigo en sala.</li>
                <li><strong>2. Tu enlace.</strong> Te lo enviamos solo a ti.</li>
                <li><strong>3. Tu código.</strong> En el taller activas tu espacio.</li>
              </ol>
              <p style={body}>
                Solo personas adultas. Sin diagnósticos ni promesas: tu salud la llevas
                siempre con tu médico. No nos mandes datos de salud.
              </p>
              <p className="me-acciones">
                <a href="/talleres" className="me-boton">Ver próximos talleres</a>
                <a href="/login" className="me-boton me-boton-claro">Ya tengo invitación</a>
              </p>
            </div>
            <figure className="me-foto me-entra-derecha">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/plants/calendula-cientifica.jpg" alt="Olivo mediterráneo en luz dorada" />
              <figcaption>Raíz, planta y mesa. Tu proceso, por etapas.</figcaption>
            </figure>
            <div className="me-correo me-entra-izquierda">
              <h2>Déjanos tu correo</h2>
              <p>Para enviarte la invitación cuando vengas a un taller. No se crea ninguna cuenta todavía.</p>
              <FormularioCorreo
                asunto="Invitación a Mi espacio"
                etiqueta="Tu correo, para tu enlace personal."
                placeholder="Taller al que vendrás (opcional)"
                boton="Guardar mi correo"
                modo="lista"
                source="mi_espacio_invitacion"
                consentimientoTexto="Acepto que guardéis mi correo para enviarme la invitación a Mi espacio, según la"
                guardadoTexto="Correo guardado. Te enviaremos tu enlace personal tras el taller."
              />
            </div>
          </div>
        )}

        {state.user && state.status !== 'active' && (
          <>
            <p style={lead}>Hola{nombre ? `, ${nombre}` : ''}. Tu espacio ya existe.</p>
            <p style={body}>
              Está vacío y en lista de espera de Quantum Pro. Cuando tengas el código de un
              taller, canjéalo aquí y se activa al momento, sin esperar a nadie.
            </p>
            {state.migrationMissing && (
              <p style={aviso}>
                Estamos terminando de encender Mi espacio por dentro. Tu cuenta ya está creada
                y estás en lista de espera; el canje de códigos se abre en cuanto se aplique
                la migración en Supabase. No tienes que hacer nada más.
              </p>
            )}
            {state.status === 'suspended' ? (
              <p style={body}>
                Tu espacio está en pausa. Escríbenos a{' '}
                <a href="mailto:hola@quantum-holistic.com?subject=Mi%20espacio%20en%20pausa" style={link}>
                  hola@quantum-holistic.com
                </a>{' '}
                y lo miramos persona a persona. No mandes datos de salud en ese correo.
              </p>
            ) : (
              <RedeemCodeForm />
            )}
            <p style={{ ...body, marginTop: 36 }}>
              Mientras tanto puedes pasear el{' '}
              <a href="/diccionario" style={link}>diccionario de plantas</a> y el{' '}
              <a href="/blog" style={link}>blog</a>. Nada se vende aquí.
            </p>
            <DatosPropios />
          </>
        )}

        {state.user && state.status === 'active' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', marginBottom: 8 }}>
              {state.profile?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={state.profile.avatar_url}
                  alt="Tu foto de perfil"
                  style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--me-border)' }}
                />
              ) : (
                <div
                  aria-label="Hueco para tu foto de perfil"
                  style={{
                    width: 84, height: 84, borderRadius: '50%', border: '2px dashed var(--me-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 30, color: 'var(--me-accent)', background: 'var(--me-surface)',
                  }}
                >
                  {(nombre || 'Q').slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p style={{ ...lead, margin: 0 }}>Hola{nombre ? `, ${nombre}` : ''}.</p>
                <p style={{ margin: '6px 0 0', fontSize: 15.5, color: 'var(--me-muted)' }}>
                  Tu espacio está activo. La foto de perfil se podrá subir aquí mismo en cuanto
                  el almacenamiento privado esté encendido del todo; de momento, tu inicial.
                </p>
              </div>
            </div>

            <h2 style={h2}>Tu proceso por etapas</h2>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
              {ETAPAS.map((etapa) => {
                const actual = etapa.id === state.stage;
                return (
                  <li
                    key={etapa.id}
                    aria-current={actual ? 'step' : undefined}
                    style={{
                      background: actual ? 'var(--me-accent)' : 'var(--me-surface)',
                      border: `1px solid ${actual ? 'var(--me-accent)' : 'var(--me-border)'}`,
                      borderRadius: 'var(--me-radius)', padding: '16px 20px',
                    }}
                  >
                    <strong style={{ color: actual ? 'var(--me-accent-text)' : 'var(--me-text)', fontSize: 17 }}>
                      {etapa.label}{actual ? ' · estás aquí' : ''}
                    </strong>
                    <span style={{ display: 'block', marginTop: 4, fontSize: 15.5, lineHeight: 1.6, color: 'var(--me-text)' }}>
                      {etapa.texto}
                    </span>
                  </li>
                );
              })}
            </ol>

            <h2 style={h2}>Tus plantas y recetas</h2>
            <p style={body}>
              Las plantas de tu etapa viven en el{' '}
              <a href="/diccionario" style={link}>diccionario</a> y las recetas en el{' '}
              <a href="/blog" style={link}>blog</a>. Las tuyas, las que Kristian te proponga
              tras revisar tus fotos, se irán quedando en este espacio.
            </p>

            <h2 style={h2}>Fotos de plantas y platos</h2>
            {state.photosReady ? (
              <SpacePhotos userId={state.user.id} photos={state.photos} />
            ) : (
              <p style={body}>
                La subida privada de fotos se está encendiendo. En cuanto el almacenamiento
                privado esté listo, aquí podrás subir fotos de plantas y de los platos que vas
                comiendo, con aviso de que pueden contener caras o lugares y con opción de
                borrarlas cuando quieras. Kristian revisará cada foto a mano antes de aconsejarte.
              </p>
            )}

            <h2 style={h2}>Notas y siguiente paso</h2>
            <SpaceNotes userId={state.user.id} notes={state.notes} />

            <p style={{ ...body, marginTop: 40 }}>
              Aquí no hay diagnósticos ni promesas ni análisis clínicos.
              Tu salud la llevas siempre con tu médico.
            </p>
            <DatosPropios />
          </>
        )}
        </div>
      </section>
    </QhShell>
  );
}

function DatosPropios() {
  return (
    <div style={{ marginTop: 48, borderTop: '1px solid var(--me-border)', paddingTop: 28 }}>
      <h2 style={{ ...h2, marginTop: 0 }}>Tus datos</h2>
      <p style={body}>
        Puedes descargar lo que guardamos de tu espacio o pedir que lo borremos todo.
        El borrado completo lo hace Kristian a mano para no borrar nada por error;
        te confirmamos por correo cuando esté hecho.
      </p>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 18 }}>
        <a href="/api/mi-espacio/export" className="cut btn" style={{ background: 'var(--me-accent)', color: 'var(--me-accent-text)', padding: '13px 26px', display: 'inline-block' }}>
          Exportar mis datos
        </a>
        <a
          href="mailto:hola@quantum-holistic.com?subject=Borrar%20mi%20espacio%20Quantum"
          className="cut btn"
          style={{ background: 'transparent', color: 'var(--me-text)', border: '1px solid var(--me-border)', padding: '13px 26px', display: 'inline-block' }}
        >
          Pedir el borrado de mi espacio
        </a>
        <a href="/cuenta" style={{ ...link, alignSelf: 'center', fontSize: 15.5 }}>Mi cuenta</a>
      </p>
    </div>
  );
}

const kicker: React.CSSProperties = {
  margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em',
  textTransform: 'uppercase', fontWeight: 600, color: 'var(--me-accent)',
};
const lead: React.CSSProperties = { margin: '0 0 20px', fontSize: 21, lineHeight: 1.65, color: 'var(--me-text)' };
const body: React.CSSProperties = { margin: '0 0 20px', fontSize: 18, lineHeight: 1.65, color: 'var(--me-text)', maxWidth: 720 };
const aviso: React.CSSProperties = {
  margin: '0 0 20px', fontSize: 16.5, lineHeight: 1.65, color: 'var(--me-text)',
  background: 'var(--me-surface)', border: '1px solid var(--me-border)', borderRadius: 'var(--me-radius)', padding: '16px 20px', maxWidth: 720,
};
const h2: React.CSSProperties = { margin: '48px 0 18px', fontSize: 30, lineHeight: 1.2, color: 'var(--me-text)' };
const link: React.CSSProperties = { color: 'var(--me-accent)' };
