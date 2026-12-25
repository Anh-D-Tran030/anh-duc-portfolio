export interface Link {
  label: string
  href: string
}

export interface Metric {
  label: string
  value: number
  highlight?: boolean
  /** Shown after the bar, such as a collision rate. */
  detail?: string
}

export interface Metrics {
  title: string
  items: Metric[]
  note: string
}

/** A step diagram. `gate` is the step where the two scenarios part ways. */
export interface Flow {
  title: string
  steps: string[]
  gate?: number
  pass: { action: string; outcome: string }
  stop?: { action: string; outcome: string }
}

/** A recording in public/demo. */
export interface Demo {
  src: string
  poster: string
  width: number
  height: number
  caption: string
}

export type ProjectId = 'operational-rag' | 'drone-navigation' | 'uniform'

/** One part of a case study. A figure, when there is one, follows the text. */
export interface CaseSection {
  title: string
  text: string[]
  flow?: Flow
  metrics?: Metrics
  demo?: Demo
}

export interface Project {
  id: ProjectId
  title: string
  /** The point of the case study in a few words. */
  story: string
  summary: string
  facts: { label: string; value: string }[]
  link: Link
  sections: CaseSection[]
  /** What is finished, what is under way and what is only an idea. */
  standing: { title: string; items: string[] }[]
}

export interface SideProject {
  id: string
  title: string
  summary: string
  status: string
  /** What works, what doesn't and what comes next. */
  notes?: { title: string; text: string }[]
  stack: string
  link: Link
}

export interface SkillArea {
  area: string
  work: string
  /** Where the work can be seen. */
  shown: Link[]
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
