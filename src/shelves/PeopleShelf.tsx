import { ShelfHeading } from '../components/ShelfHeading'
import { people } from '../content/people'

export function PeopleShelf() {
  return (
    <section className="flex flex-col gap-5 rounded-shelf bg-mint p-6 sm:p-8">
      <ShelfHeading>The people side</ShelfHeading>
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
        {people.map((entry) => (
          <div key={entry.title}>
            <h3 className="mb-1 text-xl font-extrabold">{entry.title}</h3>
            <p>{entry.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
