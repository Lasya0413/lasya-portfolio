import { useState } from 'react'
import '../styles/Projects.css'

const projects = [
  {
    name: 'Support Ticket Management System',
    category: 'Full Stack',
    description:
      'A full-stack application for managing customer support tickets, with authentication, role-based access, ticket assignment and status tracking, and dashboards.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    style: 'tickets',
    repository: 'https://github.com/Lasya0413/support-ticket-management-system.git',
    demo: 'https://support-ticket-management-system-ten.vercel.app/',
  },
  {
    name: 'Instagram Clone',
    category: 'Frontend',
    description:
      'A responsive social media application with stories, posts, search, comments, likes, sharing, and user profiles built with reusable React components.',
    stack: ['React.js', 'CSS', 'React Router', 'REST APIs'],
    style: 'instagram',
    repository: 'https://github.com/Lasya0413/Frontend-Project-.git',
    demo: 'https://frontend-project-beta-black.vercel.app/',
  },
  {
    name: 'Smart Parking System',
    category: 'AI / Computer Vision',
    description:
      'A real-time parking management system using CNN, YOLOv8, and Python, with object detection, segmentation, and vehicle tracking.',
    stack: ['Python', 'YOLOv8', 'Computer Vision', 'OCR'],
    style: 'parking',
    repository: 'https://github.com/Lasya0413/Major-Project.git',
  },
]

function TicketPreview() {
  return (
    <div className="preview-window support-window">
      <div className="mockup-topbar">
        <div className="mockup-brand">
          <span className="mockup-brand-mark">S</span>
          <strong>Support desk</strong>
        </div>
        <span className="mockup-search">⌕ &nbsp; Search tickets</span>
        <span className="mockup-user">LP</span>
      </div>
      <div className="support-layout">
        <aside className="support-sidebar">
          <span className="is-selected">Overview</span>
          <span>My tickets</span>
          <span>Customers</span>
        </aside>
        <div className="support-dashboard">
          <div className="mockup-heading">
            <strong>Support overview</strong>
            <span>Today⌄</span>
          </div>
          <div className="support-stats">
            <div><strong>24</strong><span>Open</span></div>
            <div><strong>08</strong><span>In progress</span></div>
            <div><strong>16</strong><span>Resolved</span></div>
          </div>
          <div className="support-section-title">
            <strong>Recent tickets</strong>
            <span>View all</span>
          </div>
          <div className="support-ticket-row">
            <i className="ticket-priority" />
            <div><strong>#1042 · Login issue</strong><span>Sarah Kim</span></div>
            <span className="ticket-status">Open</span>
          </div>
          <div className="support-ticket-row">
            <i className="ticket-priority is-medium" />
            <div><strong>#1039 · Billing query</strong><span>Arun Das</span></div>
            <span className="ticket-status is-progress">Working</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SocialPreview() {
  return (
    <div className="preview-window social-window">
      <div className="social-topbar">
        <strong>moments</strong>
        <span className="social-search">Search</span>
        <span className="social-user">LP</span>
      </div>
      <div className="social-stories">
        {['You', 'Maya', 'Ravi', 'Anya', 'Dev'].map((story, index) => (
          <div className="social-story" key={story}>
            <span className={`story-avatar story-avatar-${index}`} />
            <span>{story}</span>
          </div>
        ))}
      </div>
      <div className="social-post">
        <div className="social-post-heading">
          <span className="post-avatar">M</span>
          <div><strong>maya.travels</strong><span>Hyderabad, India</span></div>
          <i>•••</i>
        </div>
        <div className="social-art">
          <span className="social-art-sun" />
          <span className="social-art-hill social-art-hill-back" />
          <span className="social-art-hill social-art-hill-front" />
          <span className="social-art-caption">little moments, big memories</span>
        </div>
        <div className="social-post-footer">
          <span>♡ &nbsp; ◯ &nbsp; ➤</span>
          <span>•••</span>
        </div>
      </div>
    </div>
  )
}

function ParkingPreview() {
  const spaces = ['occupied', 'available', 'available', 'occupied', 'available', 'occupied', 'available', 'occupied']

  return (
    <div className="preview-window parking-window">
      <div className="parking-topbar">
        <strong>ParkVision</strong>
        <span><i /> LIVE MONITORING</span>
      </div>
      <div className="parking-summary">
        <div><strong>28</strong><span>Occupied</span></div>
        <div><strong>12</strong><span>Available</span></div>
        <div className="parking-occupancy"><strong>70%</strong><span>Lot occupancy</span></div>
      </div>
      <div className="parking-details">
        <div className="parking-lot">
          <div className="parking-label">PARKING LOT A <span>40 spaces</span></div>
          <div className="parking-space-grid">
            {spaces.map((space, index) => (
              <span className={`parking-space ${space}`} key={`${space}-${index}`}>
                <i />
              </span>
            ))}
          </div>
        </div>
        <div className="parking-camera">
          <span className="camera-label">CAM 01 <i>LIVE</i></span>
          <span className="camera-lane" />
          <span className="detected-car"><i />CAR · 98%</span>
        </div>
      </div>
    </div>
  )
}

function ProjectPreview({ variant }) {
  const previews = {
    tickets: <TicketPreview />,
    instagram: <SocialPreview />,
    parking: <ParkingPreview />,
  }

  return (
    <div className={`project-preview project-preview-${variant}`} aria-hidden="true">
      {previews[variant]}
    </div>
  )
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Full Stack', 'Frontend', 'AI / Computer Vision']
  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <section className="content-section projects-section scroll-reveal" id="projects">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-description">
            Selected projects showcasing full-stack development, frontend applications, and
            computer vision.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              className={activeFilter === filter ? 'project-filter is-active' : 'project-filter'}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
          <span className="project-filter-count" aria-live="polite">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.name}>
              <ProjectPreview variant={project.style} />
              <div className="project-content">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
                <p>{project.description}</p>
                <ul className="project-stack" aria-label={`${project.name} technologies`}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-actions" aria-label={`${project.name} links`}>
                  <a
                    className="project-link"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                  {project.demo && (
                    <a
                      className="project-link project-link-secondary"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects