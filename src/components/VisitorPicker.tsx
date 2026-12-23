import { visitorIds, visitors, type Visitor } from '../shelves/config'

interface VisitorPickerProps {
  visitor: Visitor
  onChange: (visitor: Visitor) => void
}

export function VisitorPicker({ visitor, onChange }: VisitorPickerProps) {
  return (
    <div role="group" aria-label="Who are you?" className="flex flex-wrap items-center gap-2.5">
      <span className="mr-1">I’m</span>
      {visitorIds.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === visitor}
          onClick={() => onChange(id)}
          className="min-h-12 cursor-pointer rounded-full border-2 border-ink px-5 font-semibold hover:bg-haze aria-pressed:bg-ink aria-pressed:text-white"
        >
          {visitors[id].label}
        </button>
      ))}
    </div>
  )
}
