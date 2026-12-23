import type { ComponentType } from 'react'
import type { ShelfId } from './config'
import { ContactShelf } from './ContactShelf'
import { EducationShelf } from './EducationShelf'
import { ExperienceShelf } from './ExperienceShelf'
import { PeopleShelf } from './PeopleShelf'
import { SkillsShelf } from './SkillsShelf'

/** Maps each shelf name in the config to the component that draws it. */
export const shelfRegistry: Record<ShelfId, ComponentType> = {
  experience: ExperienceShelf,
  skills: SkillsShelf,
  people: PeopleShelf,
  education: EducationShelf,
  contact: ContactShelf,
}
