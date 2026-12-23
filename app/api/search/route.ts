import type { NextRequest } from 'next/server'
import { api } from '@/lib/server-api'
import { ApiError } from '@/lib/api'
import type { TicketPage } from '@/lib/types'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''

  try {
    const data = await api<TicketPage>(`/tickets?q=${encodeURIComponent(q)}&limit=5`)
    return Response.json(data)
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500
    return Response.json({ error: 'failed' }, { status })
  }
}