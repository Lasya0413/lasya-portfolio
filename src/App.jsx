import { useEffect } from 'react'
import profilePhoto from './assets/lasya-profile.jpg'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import GitHubStats from './components/GitHubStats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll('.scroll-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="preview-home scroll-reveal">
          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow">Hello, I am</p>
              <h1>K Lasya Priya</h1>
              <h2>Full Stack Developer</h2>
              <p className="hero-description">
                Electronics and Communication Engineering student with a minor in AI &amp; ML.
                I build responsive web applications and enjoy solving practical problems with
                technology.
              </p>
              <div className="resume-actions">
                <a
                  className="resume-button resume-button-primary"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
                <a
                  className="resume-button resume-button-secondary"
                  href="/resume.pdf"
                  download="K-Lasya-Priya-Resume.pdf"
                >
                  Download Resume
                </a>
              </div>
            </div>
            <div className="hero-portrait">
              <img src={profilePhoto} alt="Portrait of K Lasya Priya" />
            </div>
          </div>
        </section>
        <About />
        <Skills />
        <Projects />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
