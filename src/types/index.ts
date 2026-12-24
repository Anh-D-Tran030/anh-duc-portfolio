export interface Link {
  label: string
  href: string
}

export interface Metric {
  label: string
  value: number
  highlight?: boolean
}

/** A step diagram. `gate` is the step where the two scenarios part ways. */
export interface Flow {
  title: string
  steps: string[]
  gate?: number
  pass: { action: string; outcome: string }
  stop?: { action: string; outcome: string }
}

export type ProjectId =
  | 'vaylo'
  | 'operational-rag'
  | 'uniform'
  | 'drone-navigation'
  | 'job-agent'
  | 'mlops-loop'

export interface Project {
  id: ProjectId
  title: string
  summary: string
  context: string
  /** What the project is and what it is for. */
  overview: string
  /** What was built, decided and found, one point per line. */
  points: string[]
  /** A recording in public/demo. */
  demo?: { src: string; poster: string; caption: string }
  stack: string[]
  metrics?: { title: string; items: Metric[]; note: string }
  link?: Link
  flow: Flow
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface Experience {
  id: string
  title: string
  period: string
  detail: string
}

export interface Resume {
  label: string
  href: string
  format: 'PDF' | 'DOCX'
}
