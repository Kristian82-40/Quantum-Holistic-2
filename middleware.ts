import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { safeNextPath } from '@/lib/auth-redirect';

// Refresca la sesión en las rutas con cuenta y protege terapeuta/admin.
// /mi-espacio no redirige: sin sesión muestra el enlace mágico en la propia
// página; con sesión, el servidor autoriza con getUser() antes de enseñar nada.
export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          res.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          res.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const { pathname } = req.nextUrl;
  const needsAuth = ['/cuenta', '/terapeuta', '/admin'].some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  // getUser() valida el token contra Supabase; getSession() solo lee la cookie.
  const { data: { user } } = await supabase.auth.getUser();

  if (needsAuth && !user) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.search = '';
    url.searchParams.set('redirect', safeNextPath(pathname));
    return NextResponse.redirect(url);
  }

  if (user && needsAuth) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    const role = profile?.role ?? 'user';

    if (pathname.startsWith('/terapeuta') && role !== 'terapeuta' && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }
    if (pathname.startsWith('/admin') && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  return res;
}

export const config = {
  matcher: [
    '/cuenta/:path*',
    '/terapeuta/:path*',
    '/admin/:path*',
    '/mi-espacio/:path*',
    '/login',
    '/registro',
  ],
};
