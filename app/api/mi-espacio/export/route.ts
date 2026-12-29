import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

// Exportación de los datos propios de Mi espacio en JSON. Solo con sesión,
// solo filas propias (RLS). Sin datos de salud: aquí no se guardan.
export async function GET() {
  const supabase = await getSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'sin_sesion' }, { status: 401 });
  }

  const [profile, space, notes, photos] = await Promise.all([
    supabase.from('profiles').select('full_name, email, avatar_url, created_at').eq('id', user.id).maybeSingle(),
    supabase.from('spaces').select('status, stage, source, activated_at, created_at').eq('user_id', user.id).maybeSingle(),
    supabase.from('space_notes').select('body, created_at').eq('user_id', user.id).order('created_at'),
    supabase.from('space_photos').select('kind, status, created_at').eq('user_id', user.id).order('created_at'),
  ]);

  const payload = {
    exportado_el: new Date().toISOString(),
    perfil: profile.data ?? null,
    mi_espacio: space.data ?? null,
    notas: notes.data ?? [],
    fotos: photos.data ?? [],
    aviso: space.error
      ? 'La migración de Mi espacio aún no está aplicada en Supabase; se exporta lo que existe.'
      : undefined,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="mi-espacio-quantum.json"',
      'Cache-Control': 'no-store',
    },
  });
}
