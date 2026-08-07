import skills from '../data/skills.ts'
import './Skills.css'

function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-chip">
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Skills
