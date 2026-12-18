import '../styles/GitHubStats.css'

function GitHubStats() {
  return (
    <section className="content-section github-section scroll-reveal" id="github">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">Open source activity</p>
          <h2 className="section-title">GitHub</h2>
          <p className="section-description">
            Explore my repositories and source code for the projects featured on this portfolio.
          </p>
        </div>

        <div className="github-profile-card">
          <span className="github-profile-mark" aria-hidden="true">GH</span>
          <div className="github-profile-copy">
            <span>GitHub profile</span>
            <h3>@Lasya0413</h3>
            <p>Source code and project repositories</p>
          </div>
          <a href="https://github.com/Lasya0413" target="_blank" rel="noreferrer">
            Visit GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default GitHubStats