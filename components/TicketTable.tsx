'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import type { Ticket } from '@/lib/types'
import { StatusSelect } from './StatusSelect'
import { StatusPill } from './StatusPill'

type Density = 'comfortable' | 'compact'

function subscribe(onChange: () => void) {
  window.addEventListener('density-change', onChange)
  return () => window.removeEventListener('density-change', onChange)
}

const getSaved = (): Density =>
  localStorage.getItem('density') === 'compact' ? 'compact' : 'comfortable'

const getServer = (): Density => 'comfortable'

export function TicketTable({ tickets }: { tickets: Ticket[] }) {
  // Server and first browser render use getServer, then React switches to the saved value.
  const density = useSyncExternalStore(subscribe, getSaved, getServer)

  function toggle() {
    const next = density === 'compact' ? 'comfortable' : 'compact'
    localStorage.setItem('density', next)
    window.dispatchEvent(new Event('density-change'))
  }

  return (
    <div className="card">
      <div className="toolbar" style={{ padding: 12, justifyContent: 'space-between' }}>
        <span className="muted">{tickets.length} tickets</span>
        <button onClick={toggle}>{density === 'compact' ? 'Comfortable view' : 'Compact view'}</button>
      </div>
      <table className={density}>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td className="muted">{t.id}</td>
              <td><Link href={`/tickets/${t.id}`}>{t.title}</Link></td>
              <td>{t.category.name}</td>
              <td>{t.priority}</td>
              <td><StatusPill status={t.status} /></td>
              <td><StatusSelect id={t.id} status={t.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}