import { GithubIcon, LinkedinIcon, MailIcon } from './icons.tsx'
import site from '../data/site.ts'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <h1>{site.name}</h1>
      <p className="tagline">{site.tagline}</p>
      <nav className="header-links">
        <a href={site.links.github} target="_blank" rel="noreferrer">
          <GithubIcon />
          GitHub
        </a>
        <a href={site.links.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon />
          LinkedIn
        </a>
        <a href={`mailto:${site.links.email}`}>
          <MailIcon />
          Email
        </a>
      </nav>
    </header>
  )
}

export default Header
