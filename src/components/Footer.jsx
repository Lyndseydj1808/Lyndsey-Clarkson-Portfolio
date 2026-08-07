import { MailIcon } from './icons'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>
        Lyndsey Clarkson · St. Charles, Missouri ·{' '}
        <a href="mailto:lyndseydj1808@gmail.com" className="footer-email">
          <MailIcon size={14} />
          lyndseydj1808@gmail.com
        </a>
      </p>
    </footer>
  )
}

export default Footer
