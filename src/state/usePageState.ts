import { createContext, use } from 'react'
import type { CompanyId } from '../content/experience'
import type { Visitor } from '../shelves/config'
import type { PageState } from './pageState'

export interface PageStateContextValue extends PageState {
  setVisitor: (visitor: Visitor) => void
  setCompany: (company: CompanyId) => void
  setTech: (tech: string | null) => void
}

export const PageStateContext = createContext<PageStateContextValue | null>(null)

/** What the visitor has picked on the page, and the functions that change it. */
export function usePageState() {
  const value = use(PageStateContext)
  if (!value) throw new Error('usePageState must be used inside <PageStateProvider>')
  return value
}
