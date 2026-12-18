import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#home">
          Lasya<span>.dev</span>
        </a>
        <p>K Lasya Priya · Full Stack Developer</p>
        <a className="back-to-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer