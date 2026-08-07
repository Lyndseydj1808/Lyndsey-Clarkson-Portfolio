// Shared shape for a project entry. TypeScript checks every project in
// data/projects.ts against this, and every place that reads a project
// (ProjectCard, Lightbox) against the same shape, so a typo in a field name
// or a missing property gets caught before the page ever loads.
export interface Project {
  id: string
  title: string
  subtitle: string
  status: string
  tags: string[]
  problem: string | null
  solution: string
  results: { value: string; label: string }[]
  process: string | null
  images: { src: string; caption: string }[]
  link: string | null
}
