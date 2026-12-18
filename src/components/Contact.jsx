import '../styles/Contact.css'

function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '')
    const email = String(formData.get('email') || '')
    const message = String(formData.get('message') || '')
    const composeUrl = new URL('https://mail.google.com/mail/')
    composeUrl.search = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: 'lasyapriya6024@gmail.com',
      su: `Portfolio message from ${name}`,
      body: `${message}\n\nFrom: ${name} (${email})`,
    }).toString()

    window.location.assign(composeUrl.toString())
  }

  return (
    <section className="content-section contact-section scroll-reveal" id="contact">
      <div className="section-container">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="section-kicker">Have a project in mind?</p>
            <h2 className="section-title">Let&apos;s connect.</h2>
            <p className="section-description">
              I&apos;m always happy to talk about new ideas, opportunities, and interesting
              projects.
            </p>
            <div className="contact-detail-list">
              <a className="contact-detail" href="mailto:lasyapriya6024@gmail.com">
                <span className="contact-detail-icon" aria-hidden="true">@</span>
                <div>
                  <span>Email</span>
                  <strong>lasyapriya6024@gmail.com</strong>
                </div>
              </a>
              <a className="contact-detail" href="tel:+917075808629">
                <span className="contact-detail-icon" aria-hidden="true">☎</span>
                <div>
                  <span>Phone</span>
                  <strong>+91 70758 08629</strong>
                </div>
              </a>
              <a
                className="contact-detail"
                href="https://www.linkedin.com/in/k-lasya-priya-a16bb82a6"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-detail-icon" aria-hidden="true">in</span>
                <div>
                  <span>LinkedIn</span>
                  <strong>K Lasya Priya</strong>
                </div>
              </a>
              <a
                className="contact-detail"
                href="https://github.com/Lasya0413"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-detail-icon" aria-hidden="true">GH</span>
                <div>
                  <span>GitHub</span>
                  <strong>Lasya0413</strong>
                </div>
              </a>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">⌖</span>
                <div>
                  <span>Location</span>
                  <strong>Hyderabad, India</strong>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <p className="contact-form-note">
              Opens a pre-filled draft in Gmail for you to review and send.
            </p>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required />
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="4" required />
            <button type="submit">Continue in Gmail <span aria-hidden="true">→</span></button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact