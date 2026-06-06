import './Contact.css';

export default function Contact() {
  const guarantees = [
    {
      title: 'NDA-Ready',
      desc: 'Standard non-disclosure agreements signed immediately before project consultation.'
    },
    {
      title: 'Slack Sync',
      desc: 'Seamless onboarding directly to your project Slack channels for daily check-ins.'
    },
    {
      title: 'Full IP Ownership',
      desc: 'You hold 100% of the codebase, credentials, and deployment rights from day one.'
    }
  ];

  return (
    <section id="contact" className="cta-section section-pad">
      {/* Decorative Radial Glow Background */}
      <div className="cta-radial-glow"></div>
      
      <div className="container">
        <div className="cta-box card-hover-effect reveal">
          <h2 className="cta-title">Let's Build Something Amazing Together</h2>
          
          <p className="cta-sub">
            Whether you're launching a startup, improving an existing application, 
            or need an experienced React Native specialist to join your team, I'd love to help.
          </p>

          {/* SaaS Assurances Grid */}
          <div className="cta-assurances-grid">
            {guarantees.map((g, idx) => (
              <div key={idx} className="assurance-item">
                <span className="assurance-check">✓</span>
                <div>
                  <h4 className="assurance-title">{g.title}</h4>
                  <p className="assurance-desc">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="cta-actions">
            {/* Primary button */}
            <a href="mailto:harsh@example.com?subject=React%20Native%20Project%20Inquiry" className="btn-primary cta-btn-primary">
              Get In Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* Secondary button */}
            <a href="#" className="btn-secondary cta-btn-secondary" onClick={(e) => { e.preventDefault(); alert("Resume Download Link: A real PDF copy would be linked here."); }}>
              Download Resume
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="7 10 12 15 17 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
