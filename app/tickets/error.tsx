'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'

export default function TicketsError({ reset }: { reset: () => void }) {
  const router = useRouter()

  function retry() {
    startTransition(() => {
      router.refresh() // ask the server for the data again
      reset() // clear the error screen
    })
  }

  return (
    <div className="card" style={{ padding: 16 }}>
      <p>Something went wrong while loading tickets.</p>
      <button onClick={retry}>Try again</button>
    </div>
  )
}