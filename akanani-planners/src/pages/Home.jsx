import CTA from "../components/CTA";

function Home() {
  return (
    <main className="page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="hero-tag fade-up delay-1">
              Town Planning & Development Consulting
            </span>

            <h1 className="fade-up delay-2">
              Strategic <span>Town Planning</span> <br />
              Solutions You Can Trust
            </h1>

            <p className="fade-up delay-3">
              Akanani Development Planners partners with developers, homeowners
              and government institutions to deliver compliant, sustainable and
              practical planning solutions.
            </p>

            <div className="hero-actions fade-up delay-4">
              <a href="/contact" className="btn-primary">
                Request Consultation
              </a>
              <a href="/services" className="btn-secondary">
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="quality-statement fade-up">
        <div className="container">
          <h2 className="section-title">Quality Statement</h2>
          <p className="quality-text">
            Akanani Development Planners is committed to delivering
            high-quality, compliant, and sustainable town planning and spatial
            development solutions. We uphold professional integrity, regulatory
            excellence, and continuous improvement to ensure every project meets
            statutory requirements, industry best practices, and client
            expectations. Our approach prioritises accuracy, accountability, and
            community-focused outcomes in all our services.
          </p>
        </div>
      </section>

      <section className="sectors">
        <div className="container">
          <h2 className="section-title fade-up">Sectors We Serve</h2>

          <div className="sectors-grid">
            <div className="sector-card fade-up delay-1">
              <h3>Public Sector & Municipal Planning</h3>
              <p>
                We support municipalities with spatial planning, land use
                management, policy drafting, SDFs and environmental compliance
                processes.
              </p>
            </div>

            <div className="sector-card fade-up delay-2">
              <h3>Private Property Development</h3>
              <p>
                We work with private developers, landowners and investors on
                township establishment, rezoning, feasibility studies and
                development advisory.
              </p>
            </div>

            <div className="sector-card fade-up delay-3">
              <h3>Infrastructure & Community Developmen</h3>
              <p>
                We assist with planning for housing, mixed-use precincts, public
                facilities, cemeteries and community-focused infrastructure
                projects that support sustainable growth.
              </p>
            </div>

            <div className="sector-card fade-up delay-4">
              <h3>Environmental & Sustainability Sector</h3>
              <p>
                We provide EIA coordination, EMPr development, specialist study
                management and environmental compliance solutions for diverse
                development projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-why fade-up">
        <div className="container">
          <h2 className="section-title">Why Akanani Development Planners</h2>
          <p className="home-why-text">
            With experienced registered professionals, data-driven insights and
            a commitment to sustainable development, Akanani Development
            Planners delivers planning solutions you can trust.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}

export default Home;
