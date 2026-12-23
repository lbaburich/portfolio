import { companies, type CompanyId } from '../content/experience'

/** 'GitLab CI/CD' becomes 'gitlab-ci-cd', so it reads well in a URL. */
function toSlug(tech: string) {
  return tech
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

interface TechEntry {
  name: string
  slug: string
  /** How many projects at each company used it. */
  counts: Map<CompanyId, number>
}

/** Every technology that at least one project used, built from the content so it can't get out of date. */
const entries = new Map<string, TechEntry>()

for (const company of companies) {
  for (const name of company.projects.flatMap((project) => project.tech)) {
    const entry = entries.get(name) ?? { name, slug: toSlug(name), counts: new Map() }
    entry.counts.set(company.id, (entry.counts.get(company.id) ?? 0) + 1)
    entries.set(name, entry)
  }
}

export function getTech(name: string) {
  return entries.get(name)
}

export function findTechBySlug(slug: string | null) {
  return [...entries.values()].find((entry) => entry.slug === slug)
}
