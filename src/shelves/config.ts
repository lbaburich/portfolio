export type ShelfId = 'experience' | 'skills' | 'people' | 'education' | 'contact'

/** The config that drives the page: who is visiting, and which shelves they see in what order. */
export const visitors = {
  curious: {
    label: 'just curious',
    shelves: ['experience', 'people', 'skills', 'education', 'contact'],
  },
  hiring: {
    label: 'hiring',
    shelves: ['experience', 'skills', 'education', 'people', 'contact'],
  },
  engineer: {
    label: 'an engineer',
    shelves: ['skills', 'experience', 'people', 'education', 'contact'],
  },
} as const satisfies Record<string, { label: string; shelves: readonly ShelfId[] }>

export type Visitor = keyof typeof visitors

export const visitorIds = Object.keys(visitors) as Visitor[]

export function isVisitor(value: string | null): value is Visitor {
  return value !== null && Object.hasOwn(visitors, value)
}
