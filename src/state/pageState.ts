import { companies, type CompanyId } from '../content/experience'
import { isVisitor, type Visitor } from '../shelves/config'
import { findTechBySlug, getTech } from './techIndex'

export interface PageState {
  visitor: Visitor
  company: CompanyId
  /** The technology being highlighted, or null for none. */
  tech: string | null
}

const defaults: PageState = { visitor: 'curious', company: 'tripadvisor', tech: null }

/** The newest company that used a technology. */
function latestCompanyWith(tech: string): CompanyId | undefined {
  return companies.findLast((company) => getTech(tech)?.counts.has(company.id))?.id
}

/** Highlights a technology, and moves to a company that used it if the open one didn't. */
export function withTech(state: PageState, tech: string | null): PageState {
  if (tech === null || getTech(tech)?.counts.has(state.company)) return { ...state, tech }
  return { ...state, tech, company: latestCompanyWith(tech) ?? state.company }
}

/** Reads links such as /?for=hiring&company=multicom&tech=kubernetes. Unknown values are ignored. */
export function readPageState(search: string): PageState {
  const params = new URLSearchParams(search)
  const visitor = params.get('for')
  const company = companies.find(({ id }) => id === params.get('company'))?.id
  const tech = findTechBySlug(params.get('tech'))?.name ?? null

  const state: PageState = {
    visitor: isVisitor(visitor) ? visitor : defaults.visitor,
    company: company ?? defaults.company,
    tech,
  }
  return company ? state : withTech(state, tech)
}

/** The reverse of readPageState. Defaults are left out to keep links short. */
export function writePageState(state: PageState): string {
  const params = new URLSearchParams()
  if (state.visitor !== defaults.visitor) params.set('for', state.visitor)
  if (state.company !== defaults.company) params.set('company', state.company)
  const slug = state.tech && getTech(state.tech)?.slug
  if (slug) params.set('tech', slug)
  return params.size > 0 ? `?${params}` : ''
}
