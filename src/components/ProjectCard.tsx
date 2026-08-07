import { useState } from 'react'
import type { Project } from '../types.ts'
import Lightbox from './Lightbox.tsx'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
}

// This component takes one prop, `project`, and renders it.
// Projects.tsx will call <ProjectCard project={...} /> once per project in the data file.
function ProjectCard({ project }: ProjectCardProps) {
  const { title, subtitle, status, tags, problem, solution, results, process, images, link } =
    project

  // "Complete · July 2026" becomes a badge ("Complete") plus a small date line.
  const [statusLabel, statusDate] = status.split('·').map((part) => part.trim())
  const isComplete = statusLabel.toLowerCase() === 'complete'

  // Which gallery image (if any) is currently enlarged in the lightbox.
  const [selectedImage, setSelectedImage] = useState<Project['images'][number] | null>(null)

  return (
    <article className="project-card">
      <div className="project-header">
        <div>
          <h3 className="project-title">{title}</h3>
          <p className="project-sub">{subtitle}</p>
        </div>
        <span className={`badge ${isComplete ? 'badge-complete' : 'badge-progress'}`}>
          {statusLabel}
        </span>
      </div>
      {statusDate && <p className="project-date">{statusDate}</p>}

      <ul className="tag-list">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>

      {problem && (
        <>
          <h4>The Problem</h4>
          <p>{problem}</p>
        </>
      )}

      <h4>The Solution</h4>
      <p>{solution}</p>

      {results.length > 0 && (
        <div className="results">
          {results.map((result) => (
            <div key={result.label} className="result">
              <span className="result-value">{result.value}</span>
              <span className="result-label">{result.label}</span>
            </div>
          ))}
        </div>
      )}

      {process && (
        <>
          <h4>Engineering Process</h4>
          <p>{process}</p>
        </>
      )}

      {images.length > 0 && (
        <div className="project-images">
          {images.map((image) => (
            <figure key={image.src}>
              <button
                type="button"
                className="image-thumb"
                onClick={() => setSelectedImage(image)}
              >
                <img src={image.src} alt={image.caption} loading="lazy" />
              </button>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="project-link">
          View on GitHub →
        </a>
      )}

      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </article>
  )
}

export default ProjectCard
