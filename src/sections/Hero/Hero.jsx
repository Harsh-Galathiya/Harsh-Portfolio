import './Hero.css';
import avatarImg from '../../assets/hero_avatar.png';

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Premium Vercel/Linear Backdrop Grid & Noise */}
      <div className="hero-grid-pattern"></div>
      <div className="noise-bg"></div>

      <div className="container hero-grid">
        
        {/* Left Side: Copy and CTAs */}
        <div className="hero-content">
          <div className="reveal hero-badge-wrapper">
            <span className="hero-badge">
              <span className="pulse-dot-green"></span>
              Available for new projects
            </span>
          </div>

          <h1 className="hero-title reveal" style={{ transitionDelay: '0.1s' }}>
            React Native Developer <br />
            Building Apps That Feel <br />
            <span className="text-gradient">Completely Native</span>
          </h1>

          <p className="hero-subheadline reveal" style={{ transitionDelay: '0.2s' }}>
            I bridge the gap between design and high-performance native code. 
            Specialized in shipping polished, high-fidelity iOS and Android applications that users love.
          </p>

          {/* Inline Trust Indicators Grid */}
          <div className="trust-indicators-grid reveal" style={{ transitionDelay: '0.3s' }}>
            <div className="trust-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="indicator-icon">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>2.6+ Years Experience</span>
            </div>
            
            <div className="trust-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="indicator-icon">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Multiple Production Apps</span>
            </div>
            
            <div className="trust-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="indicator-icon">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>React Native Specialist</span>
            </div>
            
            <div className="trust-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="indicator-icon">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Freelance & Full-Time</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="hero-actions reveal" style={{ transitionDelay: '0.4s' }}>
            <a href="#contact" className="btn-primary">
              Let's Work Together
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#work" className="btn-secondary">View My Work</a>
          </div>
        </div>

        {/* Right Side: Professional Visual Avatar */}
        <div className="hero-visual reveal" style={{ transitionDelay: '0.3s' }}>
          <div className="avatar-wrapper">
            <div className="glow-backdrop"></div>
            <div className="grid-overlay"></div>
            <img src={avatarImg} alt="Harsh Galathiya - React Native Specialist" className="developer-photo" />
            
            {/* Soft decorative elements */}
            <div className="floating-tech-badge tech-rn">⚛️ React Native</div>
            <div className="floating-tech-badge tech-expo">🚀 Expo</div>
          </div>
        </div>

      </div>
    </section>
  );
}
