import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SESSION_COOKIE = "session"

export function proxy(request: NextRequest) {
    const {nextUrl,  cookies} = request
    const { pathname } = nextUrl
    const session = cookies.get(SESSION_COOKIE)?.value
    

    if (pathname.startsWith("/admin") && !session) {
        return NextResponse.redirect(new URL("/login", nextUrl))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/admin", "/admin/:path*" ],
}