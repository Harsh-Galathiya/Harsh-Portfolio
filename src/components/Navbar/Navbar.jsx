import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#" className="logo">
          <span className="logo-icon">⚛️</span>
          <span className="logo-text">harsh<span className="logo-accent">.dev</span></span>
        </a>

        {/* Desktop navigation menu */}
        <div className="nav-center">
          <a href="#services" className="nav-link">Services</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#work" className="nav-link">Portfolio</a>
          <a href="#skills" className="nav-link">Toolkit</a>
          <a href="#testimonials" className="nav-link">Reviews</a>
        </div>

        <div className="nav-right">
          {/* Trust Status Pill */}
          <div className="status-badge">
            <span className="status-dot"></span>
            <span className="status-text">Available for Roles</span>
          </div>

          <a href="#contact" className="btn-primary nav-cta">Let's Talk</a>
          
          {/* Hamburger toggle button */}
          <button 
            className={`menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer menu */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
        <a href="#services" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a>
        <a href="#about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
        <a href="#work" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
        <a href="#skills" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Toolkit</a>
        <a href="#testimonials" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
        
        <div className="mobile-nav-status">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span className="status-text">Available for Freelance & Full-Time</span>
          </div>
        </div>

        <div className="mobile-nav-actions">
          <a href="#contact" className="btn-primary" style={{width: '100%', textAlign: 'center'}} onClick={() => setMobileMenuOpen(false)}>Let's Work Together</a>
        </div>
      </div>
    </nav>
  );
}
