export type CompanyId = 'mstart' | 'multicom' | 'tripadvisor'

export interface Project {
  title: string
  description: string
  tech: string[]
}

export interface Company {
  id: CompanyId
  name: string
  period: string
  role: string
  intro: string
  /** The first two projects get the big coloured cards. The rest are listed below them. */
  projects: Project[]
}

/** Oldest first, so the row reads as a timeline. */
export const companies: Company[] = [
  {
    id: 'mstart',
    name: 'mStart',
    period: 'Summer 2019',
    role: 'Intern',
    intro:
      'My first job in tech: a summer building software for a big music festival, and then working at the festival itself.',
    projects: [
      {
        title: 'A sales app for a festival',
        description: 'Built a web app that showed the festival’s sales data. 19 vendors used it.',
        tech: ['PHP', 'Laravel', 'Oracle', 'JavaScript'],
      },
      {
        title: 'The wristband help desk',
        description:
          'Led a team of students who checked guests’ wristband balances and replaced the ones that stopped working.',
        tech: [],
      },
    ],
  },
  {
    id: 'multicom',
    name: 'Multicom',
    period: '2020 to 2024',
    role: 'Intern to Java developer',
    intro:
      'Four years of full-stack Java for telecoms and banks, and on the company’s own product. I joined as a student, became a junior in 2021 and a full Java developer in 2022.',
    projects: [
      {
        title: 'The company’s first move to Kubernetes',
        description:
          'Nobody there had worked with containers. I moved a telecom client’s platform, a core app and about ten microservices, by sending a slice of traffic first and then the rest. Zero downtime.',
        tech: ['Docker', 'Kubernetes', 'OpenShift', 'Helm', 'Argo CD', 'GitLab CI/CD', 'Python'],
      },
      {
        title: 'Screens built from database rows',
        description:
          'As an intern I built the first prototype of a tool that draws app screens from configuration. It became a real product, and I later built screens for it.',
        tech: ['Java', 'Jakarta EE', 'JSF', 'Angular'],
      },
      {
        title: 'A portal for telecom staff',
        description: 'Added data-management features to an app 120 people used every day.',
        tech: ['Java', 'Jakarta EE', 'JSF', 'WebLogic', 'Oracle'],
      },
      {
        title: 'Predicted grades for schools',
        description:
          'New endpoints and a delivery pipeline for a service that shows students, teachers and parents where grades are heading.',
        tech: ['Java', 'Spring Boot', 'REST', 'GitLab CI/CD', 'OKD'],
      },
      {
        title: 'Scripts for the boring parts',
        description: 'Automated backups, file sorting, CSV clean-up and document downloads.',
        tech: ['Python', 'cron'],
      },
    ],
  },
  {
    id: 'tripadvisor',
    name: 'Tripadvisor',
    period: '2024 to 2026',
    role: 'Backend software engineer',
    intro:
      'The core platform team behind the iOS and Android apps of a travel platform with hundreds of millions of visitors a year. We ran the Java backend that every app team built on.',
    projects: [
      {
        title: 'One model for the Home screen',
        description:
          'The Home screen had 30+ hard-coded content types. I designed one model to replace them, took it through a seven-week design review, and led the move with both app teams.',
        tech: ['Java', 'REST', 'Server-driven UI', 'API design'],
      },
      {
        title: 'Faster code reviews',
        description:
          'A Slack bot that assigns reviewers and flags stale reviews, plus an AI review guide. With a team push, first reviews went from about 18 hours to 11.',
        tech: ['Python', 'Slack SDK', 'Claude Code'],
      },
      {
        title: 'A new gateway service',
        description:
          'Made the case for it, co-built it and helped run it. It started with phone verification at sign-up.',
        tech: ['Java', 'Spring Boot', 'GraphQL', 'Kubernetes', 'Grafana', 'Prometheus'],
      },
      {
        title: 'AI agents with guardrails',
        description:
          'Co-led a way for engineers to ship in codebases they don’t know. Three teams took it up.',
        tech: ['Claude Code'],
      },
      {
        title: 'Building blocks for screens',
        description:
          'Created much of a shared library of labels, chips, avatars and carousels that teams combine into new screens.',
        tech: ['Java', 'Server-driven UI'],
      },
      {
        title: 'Design tokens that write Java',
        description:
          'A generator that turns text styles from the design system into code, then opens the merge request itself.',
        tech: ['TypeScript', 'GitLab CI/CD'],
      },
      {
        title: 'Slide-up panels',
        description:
          'Owned the backend across three services, with tamper protection built together with the security team.',
        tech: ['Java', 'Signed tokens'],
      },
      {
        title: 'Keeping it running',
        description:
          'Took my turn on call: traced incidents, rolled back bad releases, and added an alert whenever one had slipped through.',
        tech: ['Grafana', 'Loki', 'PagerDuty', 'Kubernetes'],
      },
    ],
  },
]
