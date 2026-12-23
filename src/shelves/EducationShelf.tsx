import { ShelfHeading } from '../components/ShelfHeading'
import { education, languages } from '../content/education'

export function EducationShelf() {
  return (
    <section className="grid gap-x-12 gap-y-7 rounded-shelf border-2 border-ink p-6 sm:p-8 md:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-3">
        <ShelfHeading>Where I studied</ShelfHeading>
        <p>
          <strong>{education.school}</strong>, {education.period}
          <br />
          {education.degree}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <ShelfHeading>What I speak</ShelfHeading>
        <ul>
          {languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
