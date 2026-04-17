import contactImage from '../assets/contact-image.png'

function ContactPage() {
  return (
    <div className="contact-page">
      <div className="main-container">
        <div className="left-side reveal-on-scroll fade-right">
          <div className="eyebrow-tag">
            <span className="dot" />
            Trusted Since 2014
          </div>

          <h1 className="hero-heading">
            Build With <br />
            <span className="highlight">Confidence.</span>
          </h1>

          <p className="hero-sub">
            Expert construction services delivered on time, on budget, and beyond expectation.
          </p>

          <div className="image-wrapper">
            <img
              src={contactImage}
              alt="Construction worker on site"
              className="contact-image"
            />
            <div className="image-badge">
              <span className="badge-icon">🏗</span>
              <span>Licensed & Insured</span>
            </div>
          </div>

          <div className="ratings">
            <div className="rating-card">
              <h2>10+</h2>
              <p>Years Experience</p>
            </div>
            <div className="rating-card">
              <h2>4.9★</h2>
              <p>Google Rating</p>
            </div>
            <div className="rating-card">
              <h2>500+</h2>
              <p>Projects Done</p>
            </div>
          </div>
        </div>

        <div className="right-side reveal-on-scroll fade-left">
          <div className="form-box reveal-on-scroll scale-up">
            <div className="form-header">
              <p className="form-label">Get In Touch</p>
              <h2>Contact Our Team</h2>
              <p className="form-desc">
                Tell us about your project — we'll get back to you within 24 hours.
              </p>
            </div>

            <form>
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" placeholder="John Carter" />
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="input-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="service">Project Type</label>
                <select id="service">
                  <option value="">Select a service...</option>
                  <option>Residential Construction</option>
                  <option>Commercial Building</option>
                  <option>Renovation & Remodeling</option>
                  <option>Structural Repairs</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Describe your project — timeline, scope, special requirements..." />
              </div>
              <button type="submit" className="submit-btn">
                <span>Send Message</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>

            <p className="form-footer">
              🔒 Your information is secure and never shared.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
