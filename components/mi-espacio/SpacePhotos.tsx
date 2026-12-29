'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';

type Photo = {
  id: string; kind: string; status: string; created_at: string; signedUrl: string | null;
};

// Fotos privadas de plantas y platos, solo en espacio activo.
// - Se re-codifican en el navegador (fuera metadatos/ubicación) antes de subir.
// - Bucket privado, carpeta propia; la RLS impide ver las de otra persona.
// - Kristian revisa cada foto a mano antes de aconsejar. Nada se aconseja solo.
// - Cada foto se puede borrar en cualquier momento.
export default function SpacePhotos({ userId, photos }: { userId: string; photos: Photo[] }) {
  const router = useRouter();
  const [kind, setKind] = useState<'planta' | 'plato'>('planta');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const upload = async (file: File) => {
    setError('');
    if (!consent) {
      setError('Marca primero el aviso sobre caras y lugares.');
      return;
    }
    if (!file.type.startsWith('image/') || file.size > 12 * 1024 * 1024) {
      setError('Elige una imagen de menos de 12 MB.');
      return;
    }
    setLoading(true);
    try {
      const blob = await reencode(file);
      const path = `${userId}/${crypto.randomUUID()}.jpg`;
      const { error: upErr } = await supabase.storage
        .from('mi-espacio')
        .upload(path, blob, { contentType: 'image/jpeg', upsert: false });
      if (upErr) throw upErr;
      const { error: rowErr } = await supabase.from('space_photos').insert({
        user_id: userId, storage_path: path, kind, status: 'pending_review',
      });
      if (rowErr) {
        await supabase.storage.from('mi-espacio').remove([path]);
        throw rowErr;
      }
      setConsent(false);
      router.refresh();
    } catch {
      setError('No se ha podido subir la foto. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const remove = async (photo: Photo) => {
    // Borra primero la fila (con su ruta) y después el archivo privado.
    const { data } = await supabase
      .from('space_photos')
      .select('storage_path')
      .eq('id', photo.id)
      .maybeSingle();
    const { error: err } = await supabase.from('space_photos').delete().eq('id', photo.id);
    if (!err && data?.storage_path) {
      await supabase.storage.from('mi-espacio').remove([data.storage_path]);
    }
    if (!err) router.refresh();
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        {(['planta', 'plato'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            style={{
              padding: '10px 20px', fontSize: 15, cursor: 'pointer', borderRadius: 999,
              border: '1px solid var(--me-border)',
              background: kind === k ? 'var(--me-accent)' : 'transparent',
              color: kind === k ? 'var(--me-accent-text)' : 'var(--me-text)',
            }}
          >
            {k === 'planta' ? 'Foto de planta' : 'Foto de plato'}
          </button>
        ))}
      </div>

      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14.5, lineHeight: 1.6, color: 'var(--me-text)', marginBottom: 16, cursor: 'pointer', maxWidth: 640 }}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 4 }} />
        <span>
          Entiendo que la foto puede contener caras o lugares reconocibles y que la verá Kristian
          para revisarla a mano antes de aconsejarme. Es privada, no se publica y puedo borrarla
          cuando quiera. Evito fotos de menores y de otras personas sin su permiso.
        </span>
      </label>

      <label
        className="cut btn"
        style={{
          display: 'inline-block', background: 'var(--me-accent)', color: 'var(--me-accent-text)',
          padding: '13px 28px', cursor: loading ? 'wait' : 'pointer', fontSize: 15,
        }}
      >
        {loading ? 'Subiendo…' : 'Subir foto privada'}
        <input
          type="file"
          accept="image/*"
          disabled={loading}
          style={{ display: 'none' }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (f) void upload(f);
          }}
        />
      </label>
      {error && <p style={{ color: 'var(--me-error)', fontSize: 15, lineHeight: 1.6, marginTop: 14 }}>{error}</p>}

      <p style={{ color: 'var(--me-muted)', fontSize: 14.5, lineHeight: 1.65, marginTop: 16, maxWidth: 640 }}>
        Una planta silvestre nunca se da por comestible solo por una foto.
        Si hay duda, te lo decimos: no lo sé. Si puede ser tóxica: no la uses.
      </p>

      {photos.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 18, marginTop: 28 }}>
          {photos.map((p) => (
            <figure key={p.id} style={{ margin: 0, background: 'var(--me-surface)', border: '1px solid var(--me-border)', borderRadius: 6, overflow: 'hidden' }}>
              {p.signedUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.signedUrl} alt={p.kind === 'planta' ? 'Tu foto de planta' : 'Tu foto de plato'} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />
              ) : (
                <div style={{ height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--me-muted)', fontSize: 14 }}>Foto guardada</div>
              )}
              <figcaption style={{ padding: '12px 14px', fontSize: 13.5, color: 'var(--me-muted)', lineHeight: 1.55 }}>
                {p.kind === 'planta' ? 'Planta' : 'Plato'} · {new Date(p.created_at).toLocaleDateString('es-ES')}
                <br />
                {p.status === 'pending_review' ? 'Esperando revisión de Kristian' : 'Revisada'}
                <br />
                <button
                  type="button"
                  onClick={() => remove(p)}
                  style={{ background: 'none', border: 'none', color: 'var(--me-error)', cursor: 'pointer', fontSize: 13.5, padding: '6px 0 0' }}
                >
                  Borrar esta foto
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

// Re-codifica a JPEG en el navegador: fuera EXIF, ubicación y metadatos.
async function reencode(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('canvas');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error('encode');
  return blob;
}
