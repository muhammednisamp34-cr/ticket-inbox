import { cookies } from 'next/headers'
import { api as baseApi } from './api'

export async function api<T>(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get('access_token')?.value
  return baseApi<T>(path, {
    ...init,
    headers: { authorization: `Bearer ${token}`, ...init.headers },
  })
}