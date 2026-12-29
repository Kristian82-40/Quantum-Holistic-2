'use client';

import { useId, useState } from 'react';

// Formulario sin servidor: abre el correo del visitante hacia hola@quantum-holistic.com.
// Sin cobro, sin registro de pago. La web no guarda leads.
export default function FormularioCorreo({
  asunto,
  etiqueta,
  placeholder,
  boton,
}: {
  asunto: string;
  etiqueta: string;
  placeholder: string;
  boton: string;
}) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const idNombre = `qh-nombre-${uid}`;
  const idCorreo = `qh-correo-${uid}`;
  const idMensaje = `qh-mensaje-${uid}`;
  const idError = `qh-error-${uid}`;

  const enviar = () => {
    if (!correo.trim()) {
      setError('Escribe tu correo para que podamos responderte.');
      document.getElementById(idCorreo)?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Ese correo no parece completo. Revísalo, por favor: nombre@ejemplo.com.');
      document.getElementById(idCorreo)?.focus();
      return;
    }
    setError('');
    const cuerpo = [
      nombre && `Nombre: ${nombre}`,
      correo && `Correo: ${correo}`,
      mensaje && `\n${mensaje}`,
    ]
      .filter(Boolean)
      .join('\n');
    const url = `mailto:hola@quantum-holistic.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    window.location.href = url;
  };

  const campo = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 12,
    border: '1.5px solid #5b4f7a',
    background: '#F6EFE4',
    color: '#1C1306',
    fontSize: 16,
    marginBottom: 12,
  } as const;
  const rotulo = { display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600, color: '#E6DDF0' } as const;

  return (
    <div className="qh-formulario-correo">
      <style>{`.qh-formulario-correo input:focus-visible, .qh-formulario-correo textarea:focus-visible, .qh-formulario-correo button:focus-visible { outline: 3px solid #FF8A75; outline-offset: 2px; }`}</style>
      <p style={{ margin: '0 0 12px', fontSize: 15, color: '#E6DDF0' }}>{etiqueta}</p>
      <label htmlFor={idNombre} style={rotulo}>Tu nombre</label>
      <input id={idNombre} name="nombre" style={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" autoComplete="name" />
      <label htmlFor={idCorreo} style={rotulo}>Tu correo</label>
      <input
        id={idCorreo}
        name="correo"
        style={campo}
        value={correo}
        onChange={(e) => { setCorreo(e.target.value); if (error) setError(''); }}
        placeholder="Tu correo"
        type="email"
        autoComplete="email"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? idError : undefined}
      />
      <label htmlFor={idMensaje} style={rotulo}>Tu mensaje</label>
      <textarea id={idMensaje} name="mensaje" style={{ ...campo, minHeight: 90, resize: 'vertical' }} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder={placeholder} />
      {error && (
        <p id={idError} role="alert" style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: '#FFB4A6' }}>
          {error}
        </p>
      )}
      <button type="button" onClick={enviar} className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px', border: 0, fontSize: 16 }}>
        {boton}
      </button>
      <p style={{ margin: '12px 0 0', fontSize: 13, color: '#cfc6e0' }}>
        Se abre tu correo para enviarlo a hola@quantum-holistic.com. Sin cobro y sin compromiso.
      </p>
    </div>
  );
}
