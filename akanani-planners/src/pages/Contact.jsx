import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFax,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setSuccess("Message sent successfully!");
          form.current.reset();
          setLoading(false);
        },
        () => {
          setSuccess("Failed to send. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <main className="page">
      <section className="contact">
        <div className="container">
          <h1 className="section-title">Contact Us</h1>

          <p className="contact-intro">
            Get in touch with Akanani Development Planners to discuss your town
            planning or development requirements. We are available for
            consultations and professional advice.
          </p>

          <div className="contact-grid">
            {/* Contact Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="contact-form fade-up"
            >
              <input
                type="text"
                name="user_name"
                placeholder="Full Name"
                required
                className="fade-up delay-1"
              />
              <input
                type="email"
                name="user_email"
                placeholder="Email Address"
                required
                className="fade-up delay-2"
              />
              <input
                type="text"
                name="user_phone"
                placeholder="Phone Number"
                className="fade-up delay-3"
              />
              <textarea
                name="message"
                placeholder="Brief description of your project"
                rows="5"
                required
                className="fade-up delay-4"
              ></textarea>

              <button
                type="submit"
                className="btn-primary fade-up delay-5"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && (
                <p
                  className={`${
                    success.includes("successfully") ? "success" : "error"
                  } fade-up delay-6`}
                >
                  {success}
                </p>
              )}
            </form>

            {/* Contact Info (Centered Below Form) */}
            <div className="contact-info-minimal fade-up delay-2">
              <div className="contact-line">
                <FaMapMarkerAlt className="icon" />
                <p>South Africa</p>
              </div>
              <div className="contact-line">
                <FaPhoneAlt className="icon" />
                <a href="tel:+27812169732">081 216 9732</a>
              </div>
              <div className="contact-line">
                <FaFax className="icon" />
                <p>+27 00 000 0001</p>
              </div>
              <div className="contact-line">
                <FaEnvelope className="icon" />
                <a href="mailto:info@akananiplanners.co.za">
                  info@akananiplanners.co.za
                </a>
              </div>
              <div className="contact-line">
                <FaClock className="icon" />
                <p>Mon – Fri · 08:00 – 17:30</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
