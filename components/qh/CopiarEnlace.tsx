'use client';

import { useState } from 'react';

export default function CopiarEnlace() {
  const [hecho, setHecho] = useState(false);
  return (
    <button type="button" className="cut btn"
      onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setHecho(true); } catch { /* sin permiso: no pasa nada */ } }}
      style={{ font: 'inherit', background: 'transparent', color: 'inherit', border: '1.5px solid #1C1306', padding: '10px 20px', fontWeight: 400 }}>
      {hecho ? 'Enlace copiado' : 'Copiar enlace'}
    </button>
  );
}
