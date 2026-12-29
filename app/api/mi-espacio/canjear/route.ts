import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase-server';
import { hashWorkshopCode, normalizeWorkshopCode } from '@/lib/workshop-code';

export const dynamic = 'force-dynamic';

// Canje del código de taller, solo en servidor y con sesión confirmada por
// enlace mágico. La activación real la hace la RPC redeem_workshop_code
// (SECURITY DEFINER, atómica: caducidad 30 días, cupo, un canje por persona
// y límite de intentos en base de datos). Error siempre genérico.
const attempts = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > MAX_ATTEMPTS;
}

const GENERIC = { error: 'codigo_no_valido' };

export async function POST(req: NextRequest) {
  const supabase = await getSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !user.email_confirmed_at) {
    return NextResponse.json(GENERIC, { status: 401 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'sin-ip';
  if (rateLimited(`${user.id}:${ip}`)) {
    return NextResponse.json(GENERIC, { status: 429 });
  }

  let code = '';
  try {
    const body = await req.json();
    code = typeof body?.code === 'string' ? body.code : '';
  } catch {
    return NextResponse.json(GENERIC, { status: 400 });
  }
  if (normalizeWorkshopCode(code).length < 8) {
    return NextResponse.json(GENERIC, { status: 400 });
  }

  const { data, error } = await supabase.rpc('redeem_workshop_code', {
    p_code_hash: hashWorkshopCode(code),
  });
  if (error || data !== 'active') {
    return NextResponse.json(GENERIC, { status: 400 });
  }

  return NextResponse.json({ ok: true, status: 'active' });
}
