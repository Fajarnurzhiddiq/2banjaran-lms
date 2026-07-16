import { NextResponse } from 'next/server';

export function proxy(request) {
  const token = request.cookies.get('token')?.value;
  const role = request.cookies.get('role')?.value;
  const pathname = request.nextUrl.pathname;

  const publicRoutes = ['/login'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // Not logged in, trying to access protected route
  if (!token && !isPublicRoute && pathname !== '/') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  if (!token && pathname === '/') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Logged in, trying to access login page or root
  if (token && (isPublicRoute || pathname === '/')) {
    return NextResponse.redirect(new URL(`/${role}`, request.url));
  }

  // Role-based protection
  if (token && role) {
    const roleRoutes = {
      admin: ['/admin'],
      kepsek: ['/kepsek'],
      guru: ['/guru'],
      siswa: ['/siswa'],
      orangtua: ['/orangtua']
    };

    for (const [r, routes] of Object.entries(roleRoutes)) {
      if (r !== role && routes.some(route => pathname.startsWith(route))) {
        return NextResponse.redirect(new URL(`/${role}`, request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
