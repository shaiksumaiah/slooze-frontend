import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/request';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('auth_token');
    const { pathname } = request.nextUrl;

    // Public paths
    if (pathname === '/login' || pathname === '/') {
        if (token && pathname === '/login') {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
        return NextResponse.next();
    }

    // Protected paths
    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Role-based access (Client-side role check is used for UI, 
    // but we can add basic path-level gating here if we store role in cookies)
    // For now, we rely on the Product/Dashboard pages to handle their own role checks or redirects.

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/products/:path*', '/login'],
};
