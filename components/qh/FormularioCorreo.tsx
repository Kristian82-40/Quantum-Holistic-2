'use client';

import { useId, useState } from 'react';

// Dos modos: 'lista' guarda el alta en /api/leads (Supabase, con consentimiento);
// 'correo' abre el correo del visitante hacia hola@quantum-holistic.com, sin guardar.
// Sin cobro, sin registro de pago.
export default function FormularioCorreo({
  asunto,
  etiqueta,
  placeholder,
  boton,
  modo = 'correo',
  source,
  consentimientoTexto,
  guardadoTexto,
  idioma = 'es',
}: {
  asunto: string;
  etiqueta: string;
  placeholder: string;
  boton: string;
  modo?: 'correo' | 'lista';
  source?: string;
  consentimientoTexto?: string;
  guardadoTexto?: string;
  idioma?: 'es' | 'en';
}) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [consentimiento, setConsentimiento] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [empresa, setEmpresa] = useState('');
  const en = idioma === 'en';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const idNombre = `qh-nombre-${uid}`;
  const idCorreo = `qh-correo-${uid}`;
  const idMensaje = `qh-mensaje-${uid}`;
  const idError = `qh-error-${uid}`;

  const enviar = async () => {
    if (!correo.trim()) {
      setError(en ? 'Write your email so we can reply.' : 'Escribe tu correo para que podamos responderte.');
      document.getElementById(idCorreo)?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError(en ? 'That email looks incomplete. Please check it: name@example.com.' : 'Ese correo no parece completo. Revísalo, por favor: nombre@ejemplo.com.');
      document.getElementById(idCorreo)?.focus();
      return;
    }
    if (modo === 'lista' && !consentimiento) {
      setError(en ? 'Tick the consent box to save your email.' : 'Marca la casilla de consentimiento para guardar tu correo.');
      return;
    }
    setError('');
    if (modo === 'lista') {
      setEnviando(true);
      try {
        const res = await fetch('/api/leads/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: correo.trim(), source: source ?? 'waitlist_pro', consent: true, empresa }),
        });
        if (!res.ok) throw new Error('no guardado');
        setGuardado(true);
      } catch {
        setError(en ? 'Could not save. Try again or write to hola@quantum-holistic.com.' : 'No se pudo guardar. Prueba otra vez o escríbenos a hola@quantum-holistic.com.');
      } finally {
        setEnviando(false);
      }
      return;
    }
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
      <label htmlFor={idNombre} style={rotulo}>{en ? 'Your name' : 'Tu nombre'}</label>
      <input id={idNombre} name="nombre" style={campo} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={en ? 'Your name' : 'Tu nombre'} autoComplete="name" />
      <label htmlFor={idCorreo} style={rotulo}>{en ? 'Your email' : 'Tu correo'}</label>
      <input
        id={idCorreo}
        name="correo"
        style={campo}
        value={correo}
        onChange={(e) => { setCorreo(e.target.value); if (error) setError(''); }}
        placeholder={en ? 'Your email' : 'Tu correo'}
        type="email"
        autoComplete="email"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? idError : undefined}
      />
      <label htmlFor={idMensaje} style={rotulo}>{en ? 'Your message' : 'Tu mensaje'}</label>
      <textarea id={idMensaje} name="mensaje" style={{ ...campo, minHeight: 90, resize: 'vertical' }} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder={placeholder} />
      {error && (
        <p id={idError} role="alert" style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: '#FFB4A6' }}>
          {error}
        </p>
      )}
      {modo === 'lista' && (
        <>
          <input type="text" name="empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '0 0 12px', fontSize: 14, lineHeight: 1.5, color: '#E6DDF0' }}>
            <input type="checkbox" checked={consentimiento} onChange={(e) => setConsentimiento(e.target.checked)} required style={{ marginTop: 3, width: 18, height: 18 }} />
            <span>{consentimientoTexto ?? 'Acepto que guardéis mi correo para avisarme de Quantum Pro, según la'} <a href="/privacidad" style={{ color: '#FFB4A6' }}>{en ? 'privacy policy' : 'política de privacidad'}</a>{en ? '. I can ask for deletion at any time.' : '. Puedo pedir el borrado cuando quiera.'}</span>
          </label>
        </>
      )}
      {guardado && (
        <p role="status" style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700, color: '#B9E7C9' }}>
          {guardadoTexto ?? 'Guardado. Tu sitio en la lista de espera queda cuidado.'}
        </p>
      )}
      <button type="button" onClick={enviar} disabled={enviando || guardado} className="cut btn" style={{ background: '#FF8A75', color: '#1C1306', padding: '14px 28px', border: 0, fontSize: 16 }}>
        {boton}
      </button>
      <p style={{ margin: '12px 0 0', fontSize: 13, color: '#cfc6e0' }}>
{modo === 'lista' ? en ? 'We keep only your email to let you know. No charge, no commitment.' : 'Guardamos solo tu correo para avisarte. Sin cobro y sin compromiso.' : en ? 'Your email app opens to write to hola@quantum-holistic.com. No charge, no commitment.' : 'Se abre tu correo para enviarlo a hola@quantum-holistic.com. Sin cobro y sin compromiso.'}
      </p>
    </div>
  );
}
