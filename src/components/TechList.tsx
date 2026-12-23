import { getTech } from '../state/techIndex'
import { usePageState } from '../state/usePageState'

interface TechListProps {
  tech: string[]
  /** Set on the dark blue card, where the highlight needs to be light. */
  onDark?: boolean
  /** Called after a technology is picked, but not when one is switched off. */
  onPick?: () => void
}

/** Technology names. The ones used in a project are buttons that highlight those projects. */
export function TechList({ tech, onDark = false, onPick }: TechListProps) {
  const { tech: activeTech, setTech } = usePageState()
  const pressed = onDark
    ? 'aria-pressed:bg-white aria-pressed:text-ink'
    : 'aria-pressed:bg-ink aria-pressed:text-white'

  return (
    <ul className="-mx-1.5 flex flex-wrap gap-x-1.5">
      {tech.map((name) => {
        if (!getTech(name)) {
          return (
            <li key={name} className="px-1.5 py-1">
              {name}
            </li>
          )
        }

        const isActive = name === activeTech
        return (
          <li key={name}>
            <button
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setTech(isActive ? null : name)
                if (!isActive) onPick?.()
              }}
              className={`cursor-pointer rounded-lg px-1.5 py-1 font-semibold underline decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid aria-pressed:no-underline ${pressed}`}
            >
              {name}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
