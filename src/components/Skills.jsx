import '../styles/Skills.css'

const skillGroups = [
  {
    title: 'Frontend',
    description: 'Building responsive and interactive web interfaces.',
    skills: [
      ['HTML', 'H5'],
      ['CSS', 'C3'],
      ['JavaScript', 'JS'],
      ['React.js', 'Re'],
    ],
  },
  {
    title: 'Java & Backend Frameworks',
    description: 'Backend development, frameworks, APIs, and database fundamentals.',
    skills: [
      ['Java', 'Ja'],
      ['Spring Boot', 'SB'],
      ['Hibernate', 'Hb'],
      ['Node.js', 'No'],
      ['Express.js', 'Ex'],
      ['REST APIs', 'API'],
      ['SQLite', 'Sq'],
    ],
  },
  {
    title: 'AI, Computer Vision & IoT',
    description: 'Academic and project experience across AI and connected systems.',
    skills: [
      ['Python', 'Py'],
      ['Machine Learning', 'ML'],
      ['YOLOv8', 'Y8'],
      ['Computer Vision', 'CV'],
      ['OCR', 'OCR'],
      ['IoT', 'IoT'],
      ['Sensor Interfacing', 'SI'],
    ],
  },
]

const certifications = [
  {
    name: 'Internet of Robotic Things (IoRT)',
    detail: 'Workshop on IoT communication protocols and robotics integration.',
  },
  {
    name: 'IoT Internship - SkillForge',
    detail: 'Two-month hands-on training in IoT fundamentals, sensor interfacing, and prototyping.',
  },
  {
    name: 'Artificial Intelligence - HEXART.IN',
    detail: 'Training in artificial intelligence, Python, and machine learning.',
  },
]

function Skills() {
  return (
    <section className="content-section skills-section scroll-reveal" id="skills">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">What I work with</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-description">
            Technologies and training drawn from my projects and academic experience.
          </p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <section className="skill-group" key={group.title}>
              <div className="skill-group-heading">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <ul className="skill-grid">
                {group.skills.map(([name, abbreviation], index) => (
                  <li className="skill-card" key={name}>
                    <span className={`skill-mark skill-mark-${index % 4}`} aria-hidden="true">
                      {abbreviation}
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="skill-group certification-group">
          <div className="skill-group-heading">
            <h3>Certifications</h3>
            <p>Workshops, internship training, and coursework.</p>
          </div>
          <div className="certification-grid">
            {certifications.map((certification) => (
              <article className="certification-card" key={certification.name}>
                <span className="certification-mark" aria-hidden="true">✓</span>
                <div>
                  <h4>{certification.name}</h4>
                  <p>{certification.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default Skills