import { profile } from '../content/profile'
import type { Visitor } from '../shelves/config'
import { ConfigPanel } from './ConfigPanel'
import { VisitorPicker } from './VisitorPicker'

interface HeroProps {
  visitor: Visitor
  onVisitorChange: (visitor: Visitor) => void
}

export function Hero({ visitor, onVisitorChange }: HeroProps) {
  return (
    <section className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-6">
        <h1 className="text-[clamp(2.75rem,6.4vw,5rem)] leading-none font-extrabold tracking-[-0.03em] text-balance">
          {profile.headline}
        </h1>
        <p className="max-w-[34em] text-xl/normal">{profile.intro}</p>
        <VisitorPicker visitor={visitor} onChange={onVisitorChange} />
      </div>
      <div className="flex flex-col gap-4">
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            className="aspect-square w-40 rounded-shelf object-cover"
          />
        )}
        <ConfigPanel visitor={visitor} />
      </div>
    </section>
  )
}
