import { getSupabaseServerClient } from './supabase-server';

export type SpaceStatus = 'pending' | 'active' | 'suspended';

export type MiEspacioState = {
  user: { id: string; email: string | null } | null;
  profile: { full_name: string | null; email: string | null; avatar_url: string | null } | null;
  status: SpaceStatus;
  stage: string;
  // true cuando la migración de Mi espacio aún no está aplicada en Supabase:
  // se muestra lista de espera, nunca se finge un espacio activo.
  migrationMissing: boolean;
  photos: { id: string; kind: string; status: string; created_at: string; signedUrl: string | null }[];
  notes: { id: string; body: string; created_at: string }[];
  photosReady: boolean;
  theme: 'romantico' | 'joven' | 'claro';
};

// Estado de Mi espacio para la persona con sesión, autorizado en servidor
// con getUser() (valida el token contra Supabase, no solo lee la cookie).
export async function getMiEspacioState(): Promise<MiEspacioState> {
  const empty: MiEspacioState = {
    user: null, profile: null, status: 'pending', stage: 'inicio',
    migrationMissing: false, photos: [], notes: [], photosReady: false, theme: 'claro',
  };

  let supabase: Awaited<ReturnType<typeof getSupabaseServerClient>>;
  try {
    supabase = await getSupabaseServerClient();
  } catch {
    return empty;
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return empty;

  const base: MiEspacioState = { ...empty, user: { id: user.id, email: user.email ?? null } };

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, avatar_url')
    .eq('id', user.id)
    .maybeSingle();
  base.profile = profile ?? null;

  // Crea profiles + spaces(pending) si faltan. Si la migración no está
  // aplicada, la RPC no existe: se degrada a lista de espera con aviso.
  const { error: ensureError } = await supabase.rpc('ensure_my_space');
  if (ensureError) {
    base.migrationMissing = true;
    return base;
  }

  // theme puede no existir si la migración del tema aún no está aplicada:
  // se reintenta sin theme y el selector guarda en el teléfono. No se finge.
  let space: { status: string; stage: string; theme?: string } | null = null;
  let spaceError: unknown = null;
  const conTema = await supabase
    .from('spaces')
    .select('status, stage, theme')
    .eq('user_id', user.id)
    .maybeSingle();
  if (conTema.error) {
    const sinTema = await supabase
      .from('spaces')
      .select('status, stage')
      .eq('user_id', user.id)
      .maybeSingle();
    space = sinTema.data; spaceError = sinTema.error;
  } else {
    space = conTema.data;
  }
  if (spaceError || !space) {
    base.migrationMissing = true;
    return base;
  }
  base.status = (space.status as SpaceStatus) ?? 'pending';
  base.stage = space.stage ?? 'inicio';
  if (space.theme === 'romantico' || space.theme === 'joven' || space.theme === 'claro') {
    base.theme = space.theme;
  }

  if (base.status !== 'active') return base;

  const { data: notes, error: notesError } = await supabase
    .from('space_notes')
    .select('id, body, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50);
  if (!notesError) base.notes = notes ?? [];

  const { data: photos, error: photosError } = await supabase
    .from('space_photos')
    .select('id, kind, status, created_at, storage_path')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(60);
  if (!photosError) {
    base.photosReady = true;
    base.photos = await Promise.all((photos ?? []).map(async (p) => {
      const { data } = await supabase.storage
        .from('mi-espacio')
        .createSignedUrl(p.storage_path, 3600);
      return {
        id: p.id, kind: p.kind, status: p.status, created_at: p.created_at,
        signedUrl: data?.signedUrl ?? null,
      };
    }));
  }

  return base;
}
