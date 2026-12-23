import { api as publicApi } from './api'
import { api } from './server-api'
import type { Category, TicketDetail, TicketPage } from './types'

export async function getTickets(filters: { status?: string; q?: string } = {}) {
  const params = new URLSearchParams()
  if (filters.status) params.set('status', filters.status)
  if (filters.q) params.set('q', filters.q)
  return api<TicketPage>(`/tickets?${params}`)
}

export async function getTicket(id: number) {
  return api<TicketDetail>(`/tickets/${id}`)
}

export async function getCategories() {
  return publicApi<{ items: Category[] }>('/meta/categories')
}