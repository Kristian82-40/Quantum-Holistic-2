// Directorio en preparación: todavía no hay terapeutas verificados que mostrar.
// No se inventan nombres, fotos ni ciudades.
export default function TerapeutasLista() {
  return (
    <section style={{ background: '#310D4F', padding: '56px 64px 72px' }}>
      <p style={{ margin: '0 0 12px', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase', color: '#FF8A75', fontWeight: 600 }}>Terapeutas</p>
      <h1 style={{ margin: '0 0 16px', fontSize: 72, lineHeight: 1 }}>Lo estamos cuidando</h1>
      <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, maxWidth: 640, color: '#EDE3F7' }}>
        El directorio de profesionales que trabajan con plantas, medicina tradicional china, Ayurveda y nutrición todavía no está abierto. Lo publicaremos cuando haya personas verificadas, con sus datos reales.
      </p>
    </section>
  );
}
