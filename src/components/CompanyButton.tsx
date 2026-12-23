import type { Company, CompanyId } from '../content/experience'
import { getTech } from '../state/techIndex'
import { usePageState } from '../state/usePageState'

const openClasses: Record<CompanyId, string> = {
  mstart: 'border-mint bg-mint',
  multicom: 'border-marigold bg-marigold',
  tripadvisor: 'border-cobalt bg-cobalt text-white',
}

interface CompanyButtonProps {
  company: Company
  panelId: string
}

export function CompanyButton({ company, panelId }: CompanyButtonProps) {
  const { company: openId, setCompany, tech } = usePageState()
  const isOpen = company.id === openId
  const matches = tech ? (getTech(tech)?.counts.get(company.id) ?? 0) : null

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={isOpen ? panelId : undefined}
      onClick={(event) => {
        const button = event.currentTarget
        setCompany(company.id)
        // On a phone, closing a longer company above can push this button off the screen.
        requestAnimationFrame(() => button.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
      }}
      className={`flex w-full scroll-mt-4 cursor-pointer items-center justify-between gap-4 rounded-shelf border-2 px-6 py-5 text-left ${
        isOpen ? openClasses[company.id] : 'border-ink hover:bg-haze'
      }`}
    >
      <span className="flex flex-col gap-0.5">
        <span className="font-normal">{company.period}</span>
        <span className="text-[1.75rem]/8 font-extrabold tracking-tight">{company.name}</span>
        <span className="font-semibold">{company.role}</span>
        {matches !== null && (
          <span>
            {matches === 0 ? 'No projects' : `${matches} ${matches === 1 ? 'project' : 'projects'}`}
          </span>
        )}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`size-6 flex-none fill-none stroke-current stroke-[2.5] ${isOpen ? 'rotate-90' : ''}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 5 7 7-7 7" />
      </svg>
    </button>
  )
}
