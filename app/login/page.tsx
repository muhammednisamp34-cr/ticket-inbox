import { Suspense } from 'react'
import { LoginForm } from './LoginForm'

type Props = { searchParams: Promise<{ next?: string }> }

export default function LoginPage({ searchParams }: Props) {
  return (
    <>
      <h1>Log in</h1>
      <Suspense>
        <Form searchParams={searchParams} />
      </Suspense>
    </>
  )
}

async function Form({ searchParams }: Props) {
  const { next } = await searchParams
  return <LoginForm next={next ?? '/tickets'} />
}