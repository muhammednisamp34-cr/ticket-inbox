import { NextRequest, NextResponse } from 'next/server'
import { tokenCookies, type TokenPair } from '@/lib/session'

// Requests arriving together share one refresh, because a refresh token works only once
const g = globalThis as unknown as { refreshes?: Map<string, Promise<TokenPair | null>> }
const refreshes = (g.refreshes ??= new Map())

function refresh(token: string) {
  let result = refreshes.get(token)
  if (!result) {
    result = fetch(`${process.env.API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ refreshToken: token }),
    }).then((res) => (res.ok ? res.json() : null))
    refreshes.set(token, result)
    setTimeout(() => refreshes.delete(token), 30_000)
  }
  return result
}

export async function proxy(request: NextRequest) {
  if (request.cookies.has('access_token')) return NextResponse.next()

  const old = request.cookies.get('refresh_token')?.value
  const tokens = old ? await refresh(old) : null

  if (!tokens) {
    const { pathname, search } = request.nextUrl
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
    }
    const url = new URL('/login', request.url)
    url.searchParams.set('next', pathname + search)
    return NextResponse.redirect(url)
  }

  const cookies = tokenCookies(tokens)
  cookies.forEach((c) => request.cookies.set(c.name, c.value))
  const response = NextResponse.next({ request: { headers: request.headers } })
  cookies.forEach((c) => response.cookies.set(c))
  return response
}

export const config = { matcher: ['/((?!login|_next|favicon.ico).*)'] }