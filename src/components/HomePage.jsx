function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section reveal-on-scroll">
        <div className="hero-copy reveal-on-scroll fade-right delay-100">
          <span className="hero-label">Utah Concrete Experts</span>
          <h1>Salt Lake City Concrete Crafted for Modern Living</h1>
          <p>
            D Lion Concrete builds durable driveways, patios, foundations, and
            decorative surfaces across Utah with a focus on speed, quality, and
            lasting weather resistance.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Get a Free Estimate</button>
            <button className="secondary-btn">View Services</button>
          </div>
        </div>
        <div className="hero-card reveal-on-scroll fade-left delay-200">
          <div className="hero-card-top">
            <span>Trusted by Utah homeowners since 2014</span>
            <div className="hero-stat">
              <strong>500+</strong>
              <span>Completed Projects</span>
            </div>
          </div>
          <div className="hero-card-bottom">
            <div>
              <strong>4.9★</strong>
              <p>Google reviews</p>
            </div>
            <div>
              <strong>Best for</strong>
              <p>Concrete patios, driveways, repairs</p>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section reveal-on-scroll">
        <h2>Built for Utah's Climate and Lifestyle</h2>
        <div className="feature-grid">
          <article className="reveal-on-scroll delay-100">
            <h3>Freeze-Thaw Durability</h3>
            <p>
              We use concrete mixes designed to handle winter freezes, summer heat,
              and the cycles of Mountain West weather.
            </p>
          </article>
          <article className="reveal-on-scroll delay-200">
            <h3>Fast Local Service</h3>
            <p>
              Salt Lake City crews are ready to plan, pour, and finish your project
              with minimal disruption.
            </p>
          </article>
          <article className="reveal-on-scroll delay-300">
            <h3>Custom Finishes</h3>
            <p>
              Textured, colored, or exposed aggregate surfacing gives every project
              a premium, custom look.
            </p>
          </article>
        </div>
      </section>

      <section className="why-section reveal-on-scroll">
        <h2>Why Utah homeowners trust D Lion Concrete</h2>
        <div className="why-grid">
          <article className="why-card reveal-on-scroll delay-100">
            <h3>Local Expertise</h3>
            <p>We know Utah soil, weather, and building practices to deliver reliable concrete work.</p>
          </article>
          <article className="why-card reveal-on-scroll delay-200">
            <h3>Clear Pricing</h3>
            <p>Transparent estimates and honest project communication keep every job running smoothly.</p>
          </article>
          <article className="why-card reveal-on-scroll delay-300">
            <h3>Speed & Quality</h3>
            <p>Fast project turnarounds without cutting corners for a finish that lasts.</p>
          </article>
          <article className="why-card reveal-on-scroll delay-400">
            <h3>Trusted Craftsmanship</h3>
            <p>Experienced crews install durable concrete surfaces for homes, businesses, and repairs.</p>
          </article>
        </div>
      </section>

      <section className="testimonial-section reveal-on-scroll">
        <div className="testimonial-card reveal-on-scroll delay-100">
          <p>“D Lion Concrete transformed our driveway quickly and the final finish is exactly what we wanted. They handled everything with professionalism and clear communication.”</p>
          <span>- Jordan, South Salt Lake homeowner</span>
        </div>
        <div className="home-highlights">
          <article className="reveal-on-scroll scale-up delay-200">
            <strong>8+</strong>
            <span>Years serving Utah</span>
          </article>
          <article className="reveal-on-scroll scale-up delay-300">
            <strong>1,000+</strong>
            <span>Durable concrete projects</span>
          </article>
          <article className="reveal-on-scroll scale-up delay-400">
            <strong>4.9★</strong>
            <span>Average review rating</span>
          </article>
        </div>
      </section>

      <section className="cta-strip reveal-on-scroll delay-500">
        <div>
          <h2>Driveway, Patio, or Foundation Work?</h2>
          <p>Schedule a site visit with our Utah concrete specialists today.</p>
        </div>
        <button className="primary-btn">Schedule Inspection</button>
      </section>
    </div>
  )
}

export default HomePage
