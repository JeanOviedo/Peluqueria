import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/auth';
import { decrypt } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    // 1. Update session expiration if it exists
    const response = await updateSession(request);

    // 2. Check strict protection for /admin routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        // Exception: Login page itself
        if (request.nextUrl.pathname === '/admin/login') {
            return response || NextResponse.next();
        }

        const session = request.cookies.get('session')?.value;

        // Validate session
        if (!session) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        try {
            await decrypt(session);
        } catch (e) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    return response || NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
