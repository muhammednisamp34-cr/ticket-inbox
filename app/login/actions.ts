'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { API_URL } from '@/lib/api'
import { tokenCookies, type TokenPair } from '@/lib/session'

export async function login(_prev: string, formData: FormData): Promise<string> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      email: formData.get('email'),
      password: formData.get('password'),
    }),
  })

  if (res.status === 401) return 'Wrong email or password'
  if (!res.ok) return 'Login failed. Please try again.'

  const tokens: TokenPair = await res.json()
  const store = await cookies()
  tokenCookies(tokens).forEach((c) => store.set(c))

  // Only allow pages inside our own site
  const url = new URL(String(formData.get('next') || '/tickets'), 'http://local')
  redirect(url.origin === 'http://local' ? url.pathname + url.search : '/tickets')
}