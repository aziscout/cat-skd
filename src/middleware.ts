import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = process.env.JWT_SECRET || 'super-secret-cat-cpns-token-key-2026';
const encodedKey = new TextEncoder().encode(SECRET_KEY);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('session')?.value;

  const isProtected = pathname.startsWith('/dashboard') || pathname.startsWith('/exam');

  if (isProtected) {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    try {
      await jwtVerify(token, encodedKey, { algorithms: ['HS256'] });
    } catch {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Jika sudah login dan buka /login atau /register, lempar ke /dashboard
  if (token && (pathname === '/login' || pathname === '/register')) {
    try {
      await jwtVerify(token, encodedKey, { algorithms: ['HS256'] });
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } catch {
      // Biarkan jika token expired/invalid
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/exam/:path*', '/login', '/register'],
};

