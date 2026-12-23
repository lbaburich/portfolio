import { profile } from '../content/profile'

export function ContactShelf() {
  return (
    <section
      id="contact"
      className="flex scroll-mt-6 flex-wrap items-center justify-between gap-5 rounded-shelf bg-ink p-6 text-white sm:p-8"
    >
      <h2 className="text-4xl font-extrabold tracking-tight">Want to connect?</h2>
      <a
        href={profile.linkedIn}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-marigold px-6 py-3 font-semibold text-ink hover:bg-white focus-visible:outline-white"
      >
        Find me on LinkedIn
      </a>
    </section>
  )
}
