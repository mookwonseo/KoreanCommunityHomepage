import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
    const { pathname } = req.nextUrl
    const isLoggedIn = !!req.auth

    const protectedPaths = ['/profile', '/admin', '/events/create', '/forum/create']
    const isProtected = protectedPaths.some((p) => pathname.startsWith(p))

    if (isProtected && !isLoggedIn) {
        const loginUrl = new URL('/login', req.url)
        loginUrl.searchParams.set('callbackUrl', pathname)
        return NextResponse.redirect(loginUrl)
    }

    // Admin-only paths
    if (pathname.startsWith('/admin')) {
        const role = (req.auth?.user as { role?: string })?.role
        if (role !== 'admin') {
            return NextResponse.redirect(new URL('/', req.url))
        }
    }

    return NextResponse.next()
})

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
