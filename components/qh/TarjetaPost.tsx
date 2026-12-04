import Link from 'next/link';
import Foto from './Foto';

// Tarjeta de post ("Lo último del herbolario"). Sin foto, queda solo con texto: no se pinta el hueco.
export default function TarjetaPost({ href, titulo, etiqueta, resumen, src, alt, alto = 320 }: {
  href: string; titulo: string; etiqueta?: string; resumen?: string; src: string | null; alt: string; alto?: number;
}) {
  return (
    <Link href={href} className="card" style={{ display: 'flex', flexDirection: 'column', background: '#F6EFE4', color: '#1C1306', borderRadius: '20px 20px 20px 80px', overflow: 'hidden' }}>
      {src && <Foto src={src} alt={alt} style={{ height: alto, objectFit: 'contain', background: '#F6EFE4' }} />}
      <div style={{ padding: src ? '24px 28px 32px' : '32px 28px 40px' }}>
        {etiqueta && <p style={{ margin: '0 0 6px', fontSize: 13, color: '#7a2a1c', fontWeight: 600, textTransform: 'uppercase' }}>{etiqueta}</p>}
        <h3 style={{ margin: 0, fontSize: 26 }}>{titulo}</h3>
        {resumen && <p style={{ margin: '12px 0 0', lineHeight: 1.55, fontSize: 16, color: '#3b3330' }}>{resumen}</p>}
      </div>
    </Link>
  );
}
