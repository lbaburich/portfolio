import type { ReactNode } from 'react'

export function ShelfHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-3xl font-extrabold tracking-tight">{children}</h2>
}
