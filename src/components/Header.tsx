import { profile } from '../content/profile'

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <span className="text-xl font-extrabold">{profile.name}</span>
      <nav aria-label="Main">
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-block py-2.5 underline underline-offset-4 hover:text-cobalt"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
