import React from "react";

function Services() {
  return (
    <main className="page services-page">
      <section className="services container">
        {/* Intro */}
        <div className="services-intro fade-up delay-1">
          <h1 className="section-title">Our Services</h1>
          <p>
            Akanani Development Planners delivers professional town planning and
            development services that are compliant, strategic, and
            future-focused.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          <div className="service-card fade-up delay-2">
            <h3>Town Planning Applications </h3>
            <p>
              Akanani provides Rezoning, consent use, subdivision and township
              establishment applications handled professionally
            </p>
          </div>

          <div className="service-card fade-up delay-3">
            <h3>Land Use Management</h3>
            <p>
              Expert guidance on zoning rights, land use schemes and compliance
              with municipal policies.
            </p>
          </div>

          <div className="service-card fade-up delay-4">
            <h3>Development Feasibility Studies</h3>
            <p>
              Data-driven feasibility assessments to support informed planning
              and investment decisions.
            </p>
          </div>

          <div className="service-card fade-up delay-3">
            <h3>Spatial Planning & Design</h3>
            <p>
              Strategic spatial frameworks and layout planning aligned with
              sustainable development goals.
            </p>
          </div>

          <div className="service-card fade-up delay-4">
            <h3>Compliance & Advisory Services</h3>
            <p>
              Advisory services ensuring alignment with municipal, provincial
              and national legislation.
            </p>
          </div>

          <div className="service-card fade-up delay-5">
            <h3>Sustainable Planning Solutions</h3>
            <p>
              Environmentally responsible planning solutions designed for
              long-term growth and resilience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
