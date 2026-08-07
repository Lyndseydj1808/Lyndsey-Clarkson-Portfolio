import { GithubIcon, LinkedinIcon, MailIcon } from './icons'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <h1>Lyndsey Clarkson</h1>
      <p className="tagline">
        Full-Stack Developer · Career Changer · LaunchCode Software Development
      </p>
      <nav className="header-links">
        <a href="https://github.com/lyndseydj1808" target="_blank" rel="noreferrer">
          <GithubIcon />
          GitHub
        </a>
        <a href="https://linkedin.com/in/lyndsey-clarkson" target="_blank" rel="noreferrer">
          <LinkedinIcon />
          LinkedIn
        </a>
        <a href="mailto:lyndseydj1808@gmail.com">
          <MailIcon />
          Email
        </a>
      </nav>
    </header>
  )
}

export default Header
