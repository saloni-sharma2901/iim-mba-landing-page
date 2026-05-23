import "./App.css";
import {
  FaGraduationCap,
  FaRobot,
  FaUserTie,
  FaPhoneAlt,
  FaCalendarAlt,
} from "react-icons/fa";

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">

          <div className="logo-circle">
            IIM
          </div>

          <h2>IIM Sirmaur</h2>

        </div>

        <a href="#apply" className="btn-primary nav-btn">
          Apply Now
        </a>

      </nav>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <p className="tagline">
            Admissions Open — Batch 2026
          </p>

          <h1>
            India's First
            <span> AI-Native MBA </span>
            for Future Leaders
          </h1>

          <p className="hero-text">
            Learn AI, leadership and business strategy from IIM Sirmaur
            without leaving your job.
          </p>

          {/* BUTTONS */}

          <div className="hero-buttons">

            <a href="#apply" className="btn-primary">
              Apply Now
            </a>

            <a href="#apply" className="btn-secondary">
              Download Brochure
            </a>

          </div>

          {/* STATS */}

          <div className="hero-stats">

            <div className="stat-item">
              <h2>24</h2>
              <p>Months Duration</p>
            </div>

            <div className="stat-item">
              <h2>100%</h2>
              <p>Live Classes</p>
            </div>

            <div className="stat-item">
              <h2>3</h2>
              <p>AI Specializations</p>
            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features">

        <h2 className="section-title">
          Program Features
        </h2>

        <div className="feature-grid">

          <div className="feature-card">

            <FaGraduationCap className="feature-icon" />

            <h3>
              Weekend Live Classes
            </h3>

            <p>
              Attend interactive online sessions every weekend.
            </p>

          </div>

          <div className="feature-card">

            <FaRobot className="feature-icon" />

            <h3>
              AI-Powered Curriculum
            </h3>

            <p>
              Learn modern AI tools for finance, marketing and operations.
            </p>

          </div>

          <div className="feature-card">

            <FaUserTie className="feature-icon" />

            <h3>
              IIM Alumni Status
            </h3>

            <p>
              Become a part of India's prestigious alumni network.
            </p>

          </div>

        </div>

      </section>

      {/* ELIGIBILITY */}

      <section className="eligibility-section">

        <h2 className="section-title">
          Eligibility & Important Dates
        </h2>

        <div className="eligibility-card">

          <p>
            <FaGraduationCap /> Bachelor's Degree with 50% or above marks
          </p>

          <p>
            <FaUserTie /> Minimum 2 Years Professional Work Experience
          </p>

          <p>
            <FaCalendarAlt /> Application Deadline: 31st July 2026
          </p>

          <p>
            <FaRobot /> Programme Duration: 24 Months
          </p>

        </div>

      </section>

      {/* CONTACT */}

      <section className="contact-section">

        <h2 className="section-title">
          Have Questions?
        </h2>

        <div className="contact-card">

          <FaPhoneAlt className="contact-icon" />

          <h3>
            +91 98765 43210
          </h3>

          <p>
            Our admissions team is available Mon–Sat, 9 AM to 7 PM.
          </p>

          <a
            href="tel:+919876543210"
            className="btn-primary"
          >
            Call Now
          </a>

        </div>

      </section>

      {/* FORM */}

      <section className="form-section" id="apply">

        <div className="form-card">

          <h2>
            Apply for Admission
          </h2>

          <form>

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <input
              type="text"
              placeholder="Work Experience"
            />

            <button className="btn-primary form-submit">
              Submit Application
            </button>

          </form>

        </div>

      </section>

      {/* FOOTER */}

      <footer>

        <p>
          © 2026 IIM Sirmaur Online MBA Programme
        </p>

      </footer>

    </div>
  );
}

export default App;