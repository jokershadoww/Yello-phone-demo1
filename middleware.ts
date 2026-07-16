import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ADMIN_COOKIE = 'admin_auth';

export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  // حماية صفحة الأدمين
  if (url.pathname.startsWith('/admin')) {
    const authCookie = request.cookies.get(ADMIN_COOKIE);

    // إذا لم يكن مسجل الدخول، تحويله إلى صفحة تسجيل الدخول
    if (!authCookie || authCookie.value !== 'true') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // إذا كان مسجل الدخول وذهب إلى /login، تحويله إلى /admin
  if (url.pathname === '/login') {
    const authCookie = request.cookies.get(ADMIN_COOKIE);
    if (authCookie && authCookie.value === 'true') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
