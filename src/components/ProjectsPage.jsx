import { useState } from 'react'

function ProjectsPage() {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      title: 'Salt Lake City Driveway',
      description: 'Complete driveway replacement with stamped concrete finish.',
      image: 'https://via.placeholder.com/400x300/8B5A2B/FFFFFF?text=Driveway',
      location: 'Salt Lake City, UT',
      type: 'driveway',
      year: '2024',
    },
    {
      title: 'Park City Patio',
      description: 'Custom outdoor patio with exposed aggregate and lighting.',
      image: 'https://via.placeholder.com/400x300/2E8B57/FFFFFF?text=Patio',
      location: 'Park City, UT',
      type: 'patio',
      year: '2024',
    },
    {
      title: 'Riverton Foundation',
      description: 'Residential foundation repair and reinforcement.',
      image: 'https://via.placeholder.com/400x300/708090/FFFFFF?text=Foundation',
      location: 'Riverton, UT',
      type: 'foundation',
      year: '2023',
    },
    {
      title: 'Draper Walkway',
      description: 'Decorative walkway with custom color and texture.',
      image: 'https://via.placeholder.com/400x300/D2691E/FFFFFF?text=Walkway',
      location: 'Draper, UT',
      type: 'walkway',
      year: '2024',
    },
    {
      title: 'Sandy Parking Lot',
      description: 'Commercial parking lot with drainage and striping.',
      image: 'https://via.placeholder.com/400x300/696969/FFFFFF?text=Parking',
      location: 'Sandy, UT',
      type: 'commercial',
      year: '2023',
    },
    {
      title: 'West Valley Repair',
      description: 'Concrete crack repair and resurfacing project.',
      image: 'https://via.placeholder.com/400x300/8B4513/FFFFFF?text=Repair',
      location: 'West Valley, UT',
      type: 'repair',
      year: '2024',
    },
  ]

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'driveway', label: 'Driveways' },
    { key: 'patio', label: 'Patios' },
    { key: 'walkway', label: 'Walkways' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'repair', label: 'Repairs' },
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.type === filter)

  return (
    <div className="projects-page">
      <header className="projects-header reveal-on-scroll">
        <h1>Our Recent Projects</h1>
        <p>
          See the quality of our concrete work across Utah communities.
        </p>
      </header>

      <nav className="projects-nav reveal-on-scroll">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </nav>

      <div className="projects-content">
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={index}
              className="project-card reveal-on-scroll"
              style={{ transitionDelay: `${0.08 * index}s` }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-year">{project.year}</span>
                </div>
              </div>
              <div className="project-info">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <span className="project-location">{project.location}</span>
                <button className="project-cta">View Details</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="projects-cta">
        <h2>Have a Project in Mind?</h2>
        <p>Let's discuss your concrete needs and create something amazing.</p>
        <button className="primary-btn">Start Your Project</button>
      </section>
    </div>
  )
}

export default ProjectsPage
