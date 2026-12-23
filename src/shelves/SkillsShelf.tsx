import { ShelfHeading } from '../components/ShelfHeading'
import { TechList } from '../components/TechList'
import { skillGroups } from '../content/skills'

function scrollToExperience() {
  document.getElementById('experience')?.scrollIntoView()
}

export function SkillsShelf() {
  return (
    <section id="skills" className="flex scroll-mt-6 flex-col gap-5 rounded-shelf bg-mist p-6 sm:p-8">
      <div>
        <ShelfHeading>What I use</ShelfHeading>
        <p className="mt-1">Pick an underlined one to see where I used it.</p>
      </div>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-xl font-extrabold">{group.label}</h3>
            <TechList tech={group.skills} onPick={scrollToExperience} />
          </div>
        ))}
      </div>
    </section>
  )
}
