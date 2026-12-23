import type { Company, Project } from '../content/experience'
import { usePageState } from '../state/usePageState'
import { TechList } from './TechList'

export function CompanyPanel({ company, id }: { company: Company; id: string }) {
  const { tech } = usePageState()
  const [first, second, ...rest] = company.projects
  const fade = (project: Project) => (tech && !project.tech.includes(tech) ? 'opacity-35' : '')

  return (
    <div id={id} className="flex flex-col gap-7 rounded-shelf border-2 border-ink p-5 sm:p-8">
      <p className="max-w-[36em] text-xl/normal sm:text-[1.375rem]/normal">{company.intro}</p>

      <div className="grid gap-4 lg:grid-cols-5">
        {first && (
          <LeadCard project={first} onDark className={`bg-cobalt text-white lg:col-span-3 ${fade(first)}`} />
        )}
        {second && <LeadCard project={second} className={`bg-marigold lg:col-span-2 ${fade(second)}`} />}
      </div>

      {rest.length > 0 && (
        <div className="grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <article key={project.title} className={`flex flex-col gap-1 ${fade(project)}`}>
              <h4 className="text-xl/snug font-extrabold">{project.title}</h4>
              <p>{project.description}</p>
              <TechList tech={project.tech} />
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

interface LeadCardProps {
  project: Project
  className: string
  onDark?: boolean
}

function LeadCard({ project, className, onDark }: LeadCardProps) {
  return (
    <article className={`flex flex-col gap-2.5 rounded-[1.25rem] p-6 sm:p-7 ${className}`}>
      <h4 className="text-[1.75rem]/8 font-extrabold tracking-tight text-balance">{project.title}</h4>
      <p className="max-w-[34em]">{project.description}</p>
      {project.tech.length > 0 && (
        <div className="mt-auto pt-2">
          <TechList tech={project.tech} onDark={onDark} />
        </div>
      )}
    </article>
  )
}
