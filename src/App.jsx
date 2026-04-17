import { useState, useEffect } from 'react'
import HomePage from './components/HomePage.jsx'
import ServicesPage from './components/ServicesPage.jsx'
import ProjectsPage from './components/ProjectsPage.jsx'
import AboutUsPage from './components/AboutUsPage.jsx'
import FaqPage from './components/FaqPage.jsx'
import ContactPage from './components/ContactPage.jsx'
import './index.css'
import './App.css'

const pages = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'projects', label: 'Projects' },
  { key: 'about', label: 'About' },
  { key: 'faq', label: 'FAQ' },
  { key: 'contact', label: 'Contact' },
]

function App() {
  const [page, setPage] = useState('home')

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll, .animate-in')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    revealElements.forEach((el) => revealObserver.observe(el))
    return () => revealObserver.disconnect()
  }, [page])

  return (
    <div className="app-wrapper">
      <div className="page-background">
        <div className="bg-accent bg-accent-1" />
        <div className="bg-accent bg-accent-2" />
      </div>

      <header className="site-header">
        <div className="brand">D Lion Concrete</div>
        <nav className="site-nav" aria-label="Primary navigation">
          {pages.map((item) => (
            <button
              key={item.key}
              type="button"
              className={page === item.key ? 'nav-button active' : 'nav-button'}
              onClick={() => setPage(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="page-content">
        {page === 'home' && <HomePage />}
        {page === 'services' && <ServicesPage />}
        {page === 'projects' && <ProjectsPage />}
        {page === 'about' && <AboutUsPage />}
        {page === 'faq' && <FaqPage />}
        {page === 'contact' && <ContactPage />}
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div className="brand">D Lion Concrete</div>
            <p>Premium concrete services across Utah for driveways, patios, foundations, repairs, and decorative finishes.</p>
          </div>

          <div>
            <h3>Quick links</h3>
            <nav className="footer-nav" aria-label="Footer navigation">
              {pages.map((item) => (
                <button
                  key={`footer-${item.key}`}
                  type="button"
                  className="footer-link"
                  onClick={() => setPage(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h3>Contact</h3>
            <p>Salt Lake City, UT</p>
            <p>Phone: (801) 555-0199</p>
            <p>Email: info@dlionconcrete.com</p>
          </div>
        </div>
        <p className="footer-note">© 2026 D Lion Concrete. Built for Utah homeowners and businesses.</p>
      </footer>
    </div>
  )
}

export default App

