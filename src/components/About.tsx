import site from '../data/site.ts'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <h2>About</h2>
      <p>{site.about}</p>
    </section>
  )
}

export default About
