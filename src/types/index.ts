export interface Project {
  title: string
  description: string
  stack: string[]
  github?: string
  live?: string
  image?: string
}

export interface Skill {
  name: string
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other'
}