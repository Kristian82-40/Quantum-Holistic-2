'use client';

import { useState } from 'react';

// Formulario sin servidor: abre el correo del visitante hacia hola@quantum-holistic.com.
// Sin Stripe, sin cobro, sin registro de pago. La web no guarda leads.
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

  const enviar = () => {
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

  return (
    <div>
      <label style={{ display: 'block', marginBottom: 12, fontSize: 15, color: '#E6DDF0' }}>{etiqueta}</label>
      <input style={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" autoComplete="name" />
      <input style={campo} value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="Tu correo" type="email" autoComplete="email" />
      <textarea style={{ ...campo, minHeight: 90, resize: 'vertical' }} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder={placeholder} />
      <button type="button" onClick={enviar} className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px', border: 0, fontSize: 16 }}>
        {boton}
      </button>
      <p style={{ margin: '12px 0 0', fontSize: 13, color: '#cfc6e0' }}>
        Se abre tu correo para enviarlo a hola@quantum-holistic.com. Sin cobro y sin compromiso.
      </p>
    </div>
  );
}
