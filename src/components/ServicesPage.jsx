import { useState } from 'react'

function ServicesPage() {
  const [activeTab, setActiveTab] = useState('residential')

  const services = {
    residential: [
      {
        title: 'Driveways',
        description: 'Custom concrete driveways with decorative finishes and proper drainage.',
        features: ['Stamped concrete', 'Colored finishes', 'Sealing & protection'],
      },
      {
        title: 'Patios',
        description: 'Outdoor living spaces with premium concrete surfaces.',
        features: ['Exposed aggregate', 'Custom designs', 'Lighting integration'],
      },
      {
        title: 'Walkways',
        description: 'Elegant pathways connecting your home to garden areas.',
        features: ['Curved designs', 'Textured surfaces', 'Border edging'],
      },
    ],
    commercial: [
      {
        title: 'Parking Lots',
        description: 'Durable commercial parking solutions for businesses.',
        features: ['Heavy-duty mix', 'Drainage systems', 'Line striping'],
      },
      {
        title: 'Sidewalks',
        description: 'ADA-compliant sidewalks and pedestrian pathways.',
        features: ['Accessibility compliant', 'Slip-resistant', 'Custom logos'],
      },
      {
        title: 'Foundations',
        description: 'Structural foundations for commercial buildings.',
        features: ['Engineered designs', 'Reinforcement', 'Quality assurance'],
      },
    ],
    repairs: [
      {
        title: 'Crack Repair',
        description: 'Professional repair of concrete cracks and damage.',
        features: ['Structural repair', 'Surface restoration', 'Preventive sealing'],
      },
      {
        title: 'Resurfacing',
        description: 'Renew weathered concrete surfaces.',
        features: ['Cost-effective', 'Color matching', 'Texture options'],
      },
      {
        title: 'Leveling',
        description: 'Correct uneven concrete surfaces.',
        features: ['Mudjacking', 'Polymeric injection', 'Long-lasting results'],
      },
    ],
  }

  const tabs = [
    { key: 'residential', label: 'Residential' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'repairs', label: 'Repairs' },
  ]

  return (
    <div className="services-page">
      <header className="services-header reveal-on-scroll">
        <h1>Concrete Services for Utah</h1>
        <p>
          From residential driveways to commercial foundations, we deliver quality concrete solutions.
        </p>
      </header>

      <nav className="services-nav reveal-on-scroll">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`nav-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="services-content">
        <div className="services-grid">
          {services[activeTab].map((service, index) => (
            <article
              key={index}
              className="service-card reveal-on-scroll"
              style={{ transitionDelay: `${0.08 * index}s` }}
            >
              <div className="service-icon">
                <span className="icon-placeholder">🏗</span>
              </div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="service-cta">Learn More</button>
            </article>
          ))}
        </div>
      </div>

      <section className="services-cta reveal-on-scroll">
        <h2>Ready to Start Your Project?</h2>
        <p>Get a free estimate for your concrete needs in Utah.</p>
        <button className="primary-btn">Get Free Estimate</button>
      </section>
    </div>
  )
}

export default ServicesPage
