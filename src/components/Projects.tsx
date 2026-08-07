import projects from '../data/projects.ts'
import ProjectCard from './ProjectCard.tsx'

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {/* .map() turns the projects array into one <ProjectCard> per project.
          `key` is a React bookkeeping requirement, it just needs to be unique per item. */}
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  )
}

export default Projects
