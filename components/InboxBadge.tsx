'use client'

import { useEffect, useState } from 'react'

// Shows how many open tickets the team has. Refreshes every 15 seconds.
export function InboxBadge() {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const load = () =>
      fetch('/api/inbox-count')
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((d) => setOpen(d.open))
        .catch(() => setOpen(null))
    load()
    const timer = setInterval(load, 15_000)
    return () => clearInterval(timer)
  }, [])

  return <span className="pill">{open ?? '–'}</span>
}