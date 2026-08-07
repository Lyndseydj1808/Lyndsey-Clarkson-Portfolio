import './Skills.css'

const skills = [
  'Java',
  'Spring Boot',
  'JavaScript',
  'Node.js',
  'React',
  'SQL (MySQL)',
  'HTML / CSS',
  'Git & GitHub',
  'REST APIs',
  'Zapier / Workflow Automation',
]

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
