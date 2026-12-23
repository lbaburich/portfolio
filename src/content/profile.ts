interface Profile {
  name: string
  headline: string
  intro: string
  linkedIn: string
  /** Path to a file in /public, such as '/luka.jpg'. Leave null for no photo. */
  photo: string | null
}

export const profile: Profile = {
  name: 'Luka Baburić',
  headline: 'I build the backend that decides what’s on your screen.',
  intro:
    'Software engineer in Zagreb, six years in. Mostly backend, with enough frontend and infrastructure to follow an idea all the way to production. This page works like the systems I build: a small config picks the shelves and their order. Go on, change it.',
  linkedIn: 'https://www.linkedin.com/in/luka-baburic',
  photo: null,
}
