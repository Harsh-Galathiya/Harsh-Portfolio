import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">harsh.dev</div>
            <div className="footer-tagline">
              Premium mobile app developer building scalable, high-performance products for ambitious founders.
            </div>
            <div className="social-links">
              <a href="https://linkedin.com/in/harshgalathiya" className="social-link" target="_blank" rel="noopener noreferrer">in</a>
              <a href="https://github.com/harshgalathiya" className="social-link" target="_blank" rel="noopener noreferrer">GH</a>
              <a href="https://twitter.com/harshgalathiya" className="social-link" target="_blank" rel="noopener noreferrer">𝕏</a>
              <a href="https://instagram.com/harshgalathiya" className="social-link" target="_blank" rel="noopener noreferrer">IG</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Mobile App Dev</a></li>
              <li><a href="#services">UI/UX Design</a></li>
              <li><a href="#services">Backend APIs</a></li>
              <li><a href="#services">App Launch</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#work">Portfolio</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#skills">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:harsh@harshgalathiya.com">harsh@harshgalathiya.com</a></li>
              <li><a href="https://wa.me/919XXXXXXXXX" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="#">Surat, Gujarat, India</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2025 Harsh Galathiya. All rights reserved.</div>
          <div>Designed & Built with ❤️ in India</div>
        </div>
      </div>
    </footer>
  );
}
