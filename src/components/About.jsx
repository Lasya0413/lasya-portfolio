import '../styles/About.css'

const education = [
  {
    period: '30-week program',
    course: 'Intensive Java Full Stack Developer',
    institution: 'NxtWave',
    detail: 'Structured, project-based training in modern full-stack development.',
    skills: [
      'Java',
      'React',
      'Node.js',
      'Express',
      'Hibernate',
      'Spring Boot',
      'HTML',
      'CSS',
    ],
  },
  {
    period: '2022 - 2026',
    course: 'B.Tech in Electronics and Communication Engineering',
    institution: 'CMR College of Engineering & Technology',
    detail: 'Minor in AI & ML · Hyderabad',
  },
]

function About() {
  return (
    <section className="about-section scroll-reveal" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>

        <p className="about-intro">
          Electronics and Communication Engineering student with a minor in AI &amp; ML and
          hands-on web development experience. I enjoy building database-driven applications
          and working with authentication, role-based access, and REST APIs.
        </p>

        <div className="about-stats" aria-label="Portfolio statistics">
          <div className="stat-card">
            <strong>600+</strong>
            <span>hours of hands-on coding</span>
          </div>
          <div className="stat-card">
            <strong>03</strong>
            <span>featured projects</span>
          </div>
          <div className="stat-card">
            <strong>03</strong>
            <span>certifications</span>
          </div>
        </div>

        <div className="education-section">
          <h3>Education</h3>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.course}>
                <span className="education-years">{item.period}</span>
                <h4>{item.course}</h4>
                <p className="education-institution">{item.institution}</p>
                <p className="education-detail">{item.detail}</p>
                {item.skills && (
                  <ul className="education-skills" aria-label="Program technologies">
                    {item.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About