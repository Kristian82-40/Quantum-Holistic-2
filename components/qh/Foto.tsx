import Image from 'next/image';
import type { CSSProperties } from 'react';

// Foto de una planta. Sin URL (o si el archivo no existe) enseña un hueco crema "Foto pendiente",
// con las mismas medidas, para que la maqueta no se mueva cuando llegue la foto.
export default function Foto({ src, alt, style, className }: {
  src?: string | null; alt: string; style?: CSSProperties; className?: string;
}) {
  if (!src) {
    return (
      <div role="img" aria-label={`${alt} (foto pendiente)`} className={`foto-pendiente ${className ?? ''}`} style={style}>
        Foto pendiente
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} width={784} height={1168} className={className}
      style={{ display: 'block', width: '100%', ...style }} sizes="(max-width: 700px) 100vw, 50vw" />
  );
}
