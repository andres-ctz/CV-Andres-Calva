import type { ReactNode } from 'react'

interface Props {
  id: string
  titulo: string
  children: ReactNode
}

export function Seccion({ id, titulo, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>{titulo}</h2>
      {children}
    </section>
  )
}
