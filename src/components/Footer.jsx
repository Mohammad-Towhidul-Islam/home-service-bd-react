import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div>
          <h3>Home Service BD</h3>
          <p>
            Professional home repair and maintenance service platform for customers in Bangladesh.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#why-us">Why Us</a>
          <a href="#booking">Book Service</a>
        </div>

        <div>
          <h4>Services</h4>
          <a href="#services">Plumbing</a>
          <a href="#services">Electrical Repair</a>
          <a href="#services">AC Servicing</a>
          <a href="#services">Deep Cleaning</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p><FaPhoneAlt /> +880 1700-000000</p>
          <p><FaEnvelope /> support@homeservicebd.com</p>
          <p><FaMapMarkerAlt /> Dhaka, Bangladesh</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Home Service BD. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
