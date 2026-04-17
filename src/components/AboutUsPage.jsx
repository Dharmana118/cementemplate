import './AboutUsPage.css'

function StarRating({ rating, max = 5 }) {
  return (
    <div className="stars" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < rating ? 'star filled' : 'star empty'}>
          ★
        </span>
      ))}
    </div>
  )
}

function ReviewCard({ name, rating, text }) {
  return (
    <div className="review-card reveal-on-scroll scale-up">
      <StarRating rating={rating} />
      <p className="review-text">{text}</p>
      <div className="review-name">— {name}</div>
    </div>
  )
}

function LocationCard({ location }) {
  return (
    <div className="location-card reveal-on-scroll fade-right">
      <span className="location-pin" aria-hidden="true">📍</span>
      <span className="location-name">{location}</span>
    </div>
  )
}

function AboutUsPage() {
  const reviews = [
    {
      name: 'Michael R.',
      rating: 5,
      text: 'Outstanding driveway finish with clean edges and timely completion.',
    },
    {
      name: 'Sarah T.',
      rating: 5,
      text: 'Professional team, smooth concrete finish, and excellent communication.',
    },
    {
      name: 'James L.',
      rating: 4,
      text: 'Great patio work and fair pricing. Highly recommended.',
    },
  ]

  const locations = [
    'Farmington, UT, US',
    'South Jordan, UT, US',
    'Riverton, UT, US',
    'Alpine, UT, US',
    'Layton, UT, US',
    'Sandy, UT, US',
    'Draper, UT, US',
    'West Jordan, UT, US',
    'Salt Lake City, UT, US',
    'Bountiful, UT, US',
  ]

  return (
    <div className="about-page">
      <div className="about-container">
        <section className="about-section reveal-on-scroll" aria-label="About us">
          <div className="about-title">
            <span className="title-line">About</span>
            <span className="title-line accent">Us</span>
          </div>
          <div className="about-body">
            <p className="about-text">
              D Lion Concrete LLC proudly delivers premium concrete solutions across Utah.
              From driveways and patios to sidewalks and decorative concrete finishes,
              our focus is durability, clean craftsmanship, and customer satisfaction.
            </p>
            <div className="about-badges">
              <span className="badge">Licensed & Insured</span>
              <span className="badge">Free Estimates</span>
              <span className="badge">Utah Based</span>
            </div>
          </div>
        </section>

        <section className="location-section reveal-on-scroll" aria-label="Service locations">
          <h2 className="section-heading">
            <span className="heading-accent" />
            Service Locations
          </h2>
          <div className="location-grid">
            {locations.map((location, index) => (
              <LocationCard key={index} location={location} />
            ))}
          </div>
        </section>

        <section className="reviews-section reveal-on-scroll" aria-label="Customer reviews">
          <h2 className="section-heading">
            <span className="heading-accent" />
            Customer Ratings & Reviews
          </h2>
          <div className="review-grid">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutUsPage
