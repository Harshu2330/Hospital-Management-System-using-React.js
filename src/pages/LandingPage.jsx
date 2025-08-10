import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/LandingPage.css';
import '../styles/Hero.css';
import '../styles/Features.css';
import '../styles/About.css';
import '../styles/WhyUs.css';
import '../styles/Contact.css';
import heroImg from '../assets/hospital.jpg';
import aboutImg from '../assets/CM_logo-removebg-preview.png';

const LandingPage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-container">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="hero reveal">
        <div className="container hero__grid">
          <div className="hero__content">
            <h1>AI-powered Hospital Management System</h1>
            <p className="hero__subtitle">A full-featured HMS integrating all clinical, administrative, and financial workflows for efficient hospital operations.</p>
            <div className="hero__actions">
              <a href="#contact" className="btn-primary">Get Free Demo</a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="glow" />
            <img src={heroImg} alt="HMS Dashboard" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features reveal">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <p className="section-subtitle">All your hospital operations connected in one intelligent platform.</p>
          <div className="features__grid">
            {[
              { title: 'Patient Registration & EHR', desc: 'Centralized profiles, history, vitals, admission/discharge.', icon: '🩺' },
              { title: 'Appointment & Doctor Scheduling', desc: 'Online booking, calendar, SMS reminders.', icon: '📅' },
              { title: 'Staff & Roster Management', desc: 'HR tools, payroll, performance tracking.', icon: '👨‍⚕️' },
              { title: 'Facility & Bed Management', desc: 'Real-time bed tracking, equipment schedules.', icon: '🛏️' },
              { title: 'Pharmacy & Inventory Control', desc: 'Stock tracking, reordering, supplier management.', icon: '💊' },
              { title: 'Laboratory Information System', desc: 'Test ordering, result entry, device integration.', icon: '🧪' },
              { title: 'Billing & Claims Processing', desc: 'Charge master, invoicing, insurance rules.', icon: '💳' },
              { title: 'Analytics & Reporting', desc: 'Dashboards for occupancy, outcomes, finances.', icon: '📊' },
            ].map(f => (
              <article key={f.title} className="feature-card">
                <div className="feature-card__icon" aria-hidden>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about reveal">
        <div className="container about__grid">
          <div className="about__text">
            <h2 className="section-title">About Our HMS Portal</h2>
            <p className="about__desc">
              Our AI-powered HMS automates patient check-ins, lab reports, e-prescriptions, telemedicine, and compliance tracking.
              It connects departments, streamlines workflows, and ensures accurate, secure data across the care continuum.
            </p>
            <ul className="about__bullets">
              <li>Smart patient intake and triage</li>
              <li>Integrated lab, pharmacy, and radiology</li>
              <li>Telemedicine and e-prescription support</li>
              <li>Audit trails and compliance-ready logs</li>
            </ul>
          </div>
          <div className="about__visual">
            <img src={aboutImg} alt="About HMS" />
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="whyus" className="why reveal">
        <div className="container">
          <h2 className="section-title">Why Choose HMS AI?</h2>
          <ul className="why__list">
            <li>Reduces errors & waiting times with centralized records.</li>
            <li>Automates scheduling and coordination across departments.</li>
            <li>Real-time data sharing for better decision-making.</li>
            <li>Secure, scalable, and compliant with healthcare regulations.</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact reveal">
        <div className="container contact__grid">
          <div className="contact__info">
            <h2 className="section-title">Get in touch</h2>
            <p className="section-subtitle">We would love to show you a personalized demo.</p>
            <ul className="contact__details">
              <li><span>📞</span> +1 (555) 123-4567</li>
              <li><span>✉️</span> support@hms-ai.com</li>
              <li><span>📍</span> 123 Health Ave, MedCity</li>
            </ul>
          </div>
          <form className="contact__form" onSubmit={(e)=> e.preventDefault()}>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Jane Doe" required />
              </div>
              <div className="form__field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="jane@company.com" required />
              </div>
            </div>
            <div className="form__field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" placeholder="Tell us about your hospital and needs..." required />
            </div>
            <button type="submit" className="btn-primary">Send</button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
