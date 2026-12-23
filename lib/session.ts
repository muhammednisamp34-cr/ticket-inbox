export type TokenPair = { accessToken: string; refreshToken: string; expiresIn: number }

const base = {
  httpOnly: true, // browser JavaScript cannot read it
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
}

export function tokenCookies(t: TokenPair) {
  return [
    { ...base, name: 'access_token', value: t.accessToken, maxAge: t.expiresIn - 5 },
    { ...base, name: 'refresh_token', value: t.refreshToken, maxAge: 60 * 60 * 24 * 7 },
  ]
}