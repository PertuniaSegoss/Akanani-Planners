import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png.jpg";
import {
  FaCertificate,
  FaUserCheck,
  FaLeaf,
  FaBalanceScale,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}

        <div className="footer-col brand">
          <img src={logo} alt="Akanani Planners Logo" className="footer-logo" />
          <p>
            We are committed to delivering compliant, sustainable, and
            professionally executed planning solutions that meet regulatory
            standards and exceed client expectations.
          </p>

          {/* Certificate Badges */}

          <div className="footer-badges">
            <span className="badge">
              <FaCertificate className="badge-icon" />
              ISO 9001 Aligned Practices
            </span>

            <span className="badge">
              <FaUserCheck className="badge-icon" />
              Registered Professionals
            </span>

            <span className="badge">
              <FaBalanceScale className="badge-icon" />
              Regulatory Compliance
            </span>

            <span className="badge">
              <FaLeaf className="badge-icon" />
              Sustainable Development
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Town Planning</li>
            <li>Environmental Planning</li>
            <li>Land Use Management</li>
            <li>Regulatory Compliance</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>Email: info@akananiplanners.co.za</li>
            <li>Phone: 081 216 9732</li>
            <li>South Africa</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Akanani Planners. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
