import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Proxy API requests
  if (pathname.startsWith('/api/')) {
    const destination = new URL(pathname, process.env.API_URL);
    return NextResponse.rewrite(destination);
  }

  // Allow public routes
  if (['/login', '/register'].includes(pathname)) {
    return NextResponse.next();
  }

  // Protect all other routes
  const session = request.cookies.get('session');
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).)*',
  ],
};

