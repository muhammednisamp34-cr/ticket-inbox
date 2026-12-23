'use client'

import { useActionState } from 'react'
import { login } from './actions'

export function LoginForm({ next }: { next: string }) {
  const [error, action, pending] = useActionState(login, '')

  return (
    <form action={action}>
      <input type="hidden" name="next" value={next} />
      <p><input name="email" type="email" placeholder="Email" required /></p>
      <p><input name="password" type="password" placeholder="Password" required /></p>
      {error && <p role="alert">{error}</p>}
      <button disabled={pending}>{pending ? 'Logging in…' : 'Log in'}</button>
    </form>
  )
}