import Header from './components/Header';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import {
  FaBolt,
  FaShieldAlt,
  FaClock,
  FaStar,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCheckCircle,
} from 'react-icons/fa';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="eyebrow">Trusted Home Service in Bangladesh</span>
              <h1>Book professional home services at your doorstep.</h1>
              <p>
                Need plumbing, electrical repair, AC servicing, cleaning, painting, or appliance support?
                Home Service BD connects you with trained technicians across Dhaka and nearby areas.
              </p>

              <div className="hero-actions">
                <a href="#booking" className="btn btn-primary">Book a Service</a>
                <a href="tel:+8801700000000" className="btn btn-secondary">
                  <FaPhoneAlt /> Call Now
                </a>
              </div>

              <div className="trust-row">
                <div>
                  <strong>4.9/5</strong>
                  <span>Customer Rating</span>
                </div>
                <div>
                  <strong>24/7</strong>
                  <span>Support</span>
                </div>
                <div>
                  <strong>3,500+</strong>
                  <span>Jobs Completed</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-top">
                <div className="status-dot"></div>
                <span>Available Today</span>
              </div>
              <h3>Emergency home repair?</h3>
              <p>Choose your service, area, and preferred time. Our team will confirm your booking quickly.</p>
              <ul>
                <li><FaCheckCircle /> Verified technicians</li>
                <li><FaCheckCircle /> Transparent pricing</li>
                <li><FaCheckCircle /> Same-day service options</li>
              </ul>
              <a href="#booking" className="mini-link">Schedule now →</a>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container stats-grid">
            <div className="stat-card">
              <FaShieldAlt />
              <h3>Verified Experts</h3>
              <p>Skilled professionals checked for quality, safety, and reliability.</p>
            </div>
            <div className="stat-card">
              <FaClock />
              <h3>Fast Booking</h3>
              <p>Request a service online and get confirmation without hassle.</p>
            </div>
            <div className="stat-card">
              <FaStar />
              <h3>Quality Work</h3>
              <p>Service completion with customer-focused support and follow-up.</p>
            </div>
          </div>
        </section>

        <Services />

        <section className="why-section" id="why-us">
          <div className="container why-grid">
            <div>
              <span className="section-tag">Why Choose Us</span>
              <h2>Reliable service for modern Bangladeshi homes.</h2>
              <p>
                We keep the process simple: submit your request, get a confirmation call,
                receive service from a professional, and pay with confidence.
              </p>
            </div>

            <div className="why-list">
              <div className="why-item">
                <FaBolt />
                <div>
                  <h4>Quick response</h4>
                  <p>Designed for urgent repair and scheduled maintenance needs.</p>
                </div>
              </div>
              <div className="why-item">
                <FaMapMarkerAlt />
                <div>
                  <h4>Bangladesh focused</h4>
                  <p>Service coverage for Dhaka, Mirpur, Uttara, Dhanmondi, Gulshan, Banani, and nearby areas.</p>
                </div>
              </div>
              <div className="why-item">
                <FaShieldAlt />
                <div>
                  <h4>Professional handling</h4>
                  <p>Clear communication, clean work, and safety-first service execution.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <BookingForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;
