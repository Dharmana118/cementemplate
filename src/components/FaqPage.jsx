import { useState } from 'react'

function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('general')

  const faqCategories = {
    general: [
      {
        question: 'How long does a typical concrete project take?',
        answer: 'Most projects take 1-3 days depending on size and complexity. We\'ll provide a detailed timeline during your consultation.',
      },
      {
        question: 'Do you provide free estimates?',
        answer: 'Yes, we offer free on-site estimates for all projects. Contact us to schedule your consultation.',
      },
      {
        question: 'What areas do you serve?',
        answer: 'We serve all of Utah, including Salt Lake City, Park City, Riverton, Draper, and surrounding areas.',
      },
      {
        question: 'Do you offer warranties?',
        answer: 'Yes, we provide warranties on our workmanship and materials. Details vary by project type.',
      },
    ],
    services: [
      {
        question: 'What types of concrete finishes do you offer?',
        answer: 'We offer stamped concrete, exposed aggregate, colored finishes, textured surfaces, and custom decorative options.',
      },
      {
        question: 'Can you match existing concrete?',
        answer: 'Yes, we can match color, texture, and finish to existing concrete surfaces for seamless repairs.',
      },
      {
        question: 'Do you handle commercial projects?',
        answer: 'Absolutely! We specialize in commercial concrete including parking lots, sidewalks, and building foundations.',
      },
    ],
    weather: [
      {
        question: 'How do you handle winter weather?',
        answer: 'We use concrete mixes designed for Utah\'s freeze-thaw cycles and follow proper curing procedures to ensure durability.',
      },
      {
        question: 'Can you work in cold weather?',
        answer: 'We can work in temperatures down to 40°F with proper protection. Below that, we use heated enclosures for optimal results.',
      },
      {
        question: 'How does Utah weather affect concrete?',
        answer: 'Utah\'s dry climate and temperature swings require special concrete mixes and curing methods to prevent cracking.',
      },
    ],
    payment: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept cash, checks, and major credit cards. Financing options may be available for larger projects.',
      },
      {
        question: 'Do you require deposits?',
        answer: 'We typically require a 30-50% deposit to secure materials and scheduling. Final payment is due upon completion.',
      },
      {
        question: 'Do you accept insurance claims?',
        answer: 'Yes, we work with insurance companies for approved claims and can provide necessary documentation.',
      },
    ],
  }

  const categories = [
    { key: 'general', label: 'General', icon: '❓' },
    { key: 'services', label: 'Services', icon: '🏗' },
    { key: 'weather', label: 'Weather', icon: '❄' },
    { key: 'payment', label: 'Payment', icon: '💳' },
  ]

  return (
    <div className="faq-page">
      <header className="faq-header reveal-on-scroll">
        <h1>Frequently Asked Questions</h1>
        <p>
          Get answers to common questions about our concrete services in Utah.
        </p>
      </header>

      <nav className="faq-nav reveal-on-scroll">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`faq-nav-btn ${activeCategory === cat.key ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            <span className="nav-icon">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </nav>

      <div className="faq-content">
        <div className="faq-list">
          {faqCategories[activeCategory].map((faq, index) => (
            <details key={index} className="faq-item reveal-on-scroll">
              <summary className="faq-question">
                <span className="question-icon">Q</span>
                {faq.question}
                <span className="expand-icon">▼</span>
              </summary>
              <div className="faq-answer">
                <span className="answer-icon">A</span>
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>

      <section className="faq-cta reveal-on-scroll">
        <h2>Still Have Questions?</h2>
        <p>Our team is here to help. Contact us for personalized answers.</p>
        <button className="primary-btn">Contact Us</button>
      </section>
    </div>
  )
}

export default FaqPage
