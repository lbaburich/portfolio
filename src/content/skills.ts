export interface SkillGroup {
  label: string
  /** A skill becomes clickable when a project in experience.ts lists the same name under `tech`. */
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    label: 'Frameworks and APIs',
    skills: [
      'Spring Boot',
      'Spring Security',
      'Jakarta EE',
      'JSF',
      'Angular',
      'React',
      'REST',
      'GraphQL',
      'OAuth',
    ],
  },
  {
    label: 'Data and messaging',
    skills: ['PostgreSQL', 'MySQL', 'Oracle', 'Redis', 'Elasticsearch', 'Kafka'],
  },
  {
    label: 'Infrastructure',
    skills: ['Docker', 'Kubernetes', 'Helm', 'OpenShift', 'Argo CD', 'GitLab CI/CD'],
  },
  { label: 'Watching it run', skills: ['Grafana', 'Loki', 'Prometheus', 'PagerDuty'] },
  {
    label: 'Ways of working',
    skills: ['Design reviews', 'Load testing', 'Contract testing', 'Code review', 'Claude Code'],
  },
]
