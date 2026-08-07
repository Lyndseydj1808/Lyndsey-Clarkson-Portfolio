import { MailIcon } from './icons.tsx'
import site from '../data/site.ts'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>
        {site.name} · {site.location} ·{' '}
        <a href={`mailto:${site.links.email}`} className="footer-email">
          <MailIcon size={14} />
          {site.links.email}
        </a>
      </p>
    </footer>
  )
}

export default Footer
