import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyTokenEdge } from '@/lib/auth-edge';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin/dashboard routes
  if (pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('token')?.value;

    console.log('Middleware: Checking dashboard access for', pathname);
    console.log('Middleware: Token present?', !!token);

    if (!token) {
      console.log('Middleware: No token, redirecting to login');
      return NextResponse.redirect(new URL('/login', request.url));
    }

    console.log('Middleware: Token value (first 20 chars):', token.substring(0, 20) + '...');
    const payload = await verifyTokenEdge(token);
    console.log('Middleware: Token valid?', !!payload);
    if (payload) {
      console.log('Middleware: Token payload:', payload);
    }

    if (!payload) {
      console.log('Middleware: Invalid token, redirecting to login');
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('token');
      return response;
    }

    console.log('Middleware: Access granted to', pathname);
    // Allow access to dashboard
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};

