import { connection } from 'next/server'
import { api } from '@/lib/server-api'
import { ApiError } from '@/lib/api'

export async function GET() {
  await connection()

  try {
    const data = await api<{ open: number }>('/tickets/inbox-count')
    return Response.json(data)
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500
    return Response.json({ error: 'failed' }, { status })
  }
}