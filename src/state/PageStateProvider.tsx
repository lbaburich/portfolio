import { startTransition, useEffect, useState, type ReactNode } from 'react'
import { readPageState, withTech, writePageState } from './pageState'
import { PageStateContext } from './usePageState'

/** Holds what the visitor picked, and keeps it in the URL so any view of the page can be linked. */
export function PageStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => readPageState(window.location.search))

  useEffect(() => {
    const { pathname, hash } = window.location
    window.history.replaceState(null, '', pathname + writePageState(state) + hash)
  }, [state])

  return (
    <PageStateContext
      value={{
        ...state,
        // <ViewTransition> only animates updates that are marked as transitions.
        setVisitor: (visitor) => startTransition(() => setState((prev) => ({ ...prev, visitor }))),
        setCompany: (company) => setState((prev) => ({ ...prev, company })),
        setTech: (tech) => setState((prev) => withTech(prev, tech)),
      }}
    >
      {children}
    </PageStateContext>
  )
}
