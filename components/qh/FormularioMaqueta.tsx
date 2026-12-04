'use client';

import { useState } from 'react';

// Formulario de maqueta: no envía datos a ningún sitio hasta que esté el aviso de privacidad.
export default function FormularioMaqueta({ titulo, boton, children }: { titulo: string; boton: string; children: React.ReactNode }) {
  const [aviso, setAviso] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setAviso(true); }} style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <h2 style={{ margin: '0 0 8px', fontSize: 44 }}>{titulo}</h2>
      {children}
      <button type="submit" className="cut btn" style={{ alignSelf: 'flex-start', font: 'inherit', fontWeight: 600, background: '#FF8A75', color: '#1C1306', border: 'none', padding: '16px 32px' }}>{boton}</button>
      {aviso && <p role="status" style={{ margin: 0, color: '#FFB4A6' }}>Las reservas se abrirán muy pronto. Todavía no guardamos ningún dato.</p>}
    </form>
  );
}
