import { useState } from 'react';
import { FaBars, FaTimes, FaHome } from 'react-icons/fa';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span><FaHome /></span>
          Home Service BD
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#why-us" onClick={closeMenu}>Why Us</a>
          <a href="#booking" onClick={closeMenu}>Booking</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#booking" className="nav-cta" onClick={closeMenu}>Get Service</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
