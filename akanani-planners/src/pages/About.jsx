import React from "react";
import {
  FaUserTie,
  FaChartLine,
  FaProjectDiagram,
  FaUsers,
  FaGavel,
  FaLeaf,
} from "react-icons/fa";

function About() {
  return (
    <main className="page about-page">
      <section className="about container">
        {/* About Us */}
        <div className="about-us fade-up delay-1">
          <h1 className="section-title">About Us</h1>
          <p>
            Akanani Development Planners is dedicated to providing professional
            town planning and development services. We pride ourselves on
            delivering innovative solutions and excellent customer service.
            Akanani Development Planners (Pty) Ltd is a dynamic town and
            regional planning consultancy that specialises in sustainable
            land-use management and integrated development solutions for public
            and private sector clients. Founded in April 2014, Akanani brings
            together a youthful yet experienced multi-disciplinary team with
            expertise in spatial planning, environmental assessment, GIS,
            surveying, project management, and property valuation.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="vision-mission fade-up delay-2">
          <div className="column">
            <h3>Vision</h3>
            <p>
              Bringing commitment, integrity and competenceto the Town Planning
              field.
            </p>
          </div>
          <div className="column">
            <h3>Mission</h3>
            <p>
              To offerprofessional services that aspire change, growth and
              improvement in the most cost effective and sustainable manner.
            </p>
          </div>
        </div>

        {/* Years in Business */}
        <div className="years-in-business fade-up delay-3">
          <h1 className="years-number">+10</h1>
          <p className="years-text">Years in Business</p>
        </div>

        {/* Why Choose Us */}
        <div className="why-choose-us fade-up delay-3">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="choose-us-grid">
            <div className="choose-column">
              <div className="column-header">
                <FaUserTie className="icon" />
                <h4>Experienced Registered Professionals</h4>
              </div>
              <p>
                Our team is led by qualified, SACPLAN-registered planners with a
                proven track record in delivering compliant, high-impact
                planning and environmental projects across South Africa.{" "}
              </p>
            </div>

            <div className="choose-column">
              <div className="column-header">
                <FaChartLine className="icon" />
                <h4>Data-Driven Spatial & Environmental Insights</h4>
              </div>
              <p>
                Our work is backed by high-quality GIS mapping, spatial analysis
                and coordinated specialist studies, ensuring every project is
                supported with precise, evidence-based information.
              </p>
            </div>

            <div className="choose-column">
              <div className="column-header">
                <FaProjectDiagram className="icon" />
                <h4>End-to-End Project Coordination</h4>
              </div>
              <p>
                We manage the entire development lifecycle — from feasibility
                and planning to approvals and implementation support — ensuring
                clients have one reliable, accountable partner throughout.
              </p>
            </div>

            <div className="choose-column">
              <div className="column-header">
                <FaUsers className="icon" />
                <h4>Transparent, Community-Focused Engagement</h4>
              </div>
              <p>
                We facilitate structured stakeholder and public participation
                processes that build trust, strengthen community support and
                align every project with social and environmental needs.{" "}
              </p>
            </div>

            <div className="choose-column">
              <div className="column-header">
                <FaGavel className="icon" />
                <h4>Municipal & Regulatory Compliance</h4>
              </div>
              <p>
                We understand municipal processes, national legislation and
                approval requirements, allowing us to fast-track submissions and
                reduce delays through informed, accurate planning practices.
              </p>
            </div>

            <div className="choose-column">
              <div className="column-header">
                <FaLeaf className="icon" />
                <h4>Sustainable, Future-Ready Development Solutions</h4>
              </div>
              <p>
                We prioritise sustainability, compliance and long-term growth,
                ensuring every development contributes to resilient, inclusive
                and environmentally responsible communities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
