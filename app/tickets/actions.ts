'use server'

import { refresh } from 'next/cache'
import { api } from '@/lib/api'
import type { TicketStatus } from '@/lib/types'

export async function updateStatus(id: number, status: TicketStatus) {
  await api(`/tickets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  refresh() // show the new data on screen
}