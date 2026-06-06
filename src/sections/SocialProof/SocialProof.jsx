import './SocialProof.css';

export default function SocialProof() {
  const benefitCards = [
    {
      title: 'Clean & Type-Safe Code',
      desc: 'Writing structured, strictly typed TypeScript that runs safely, is easy to maintain, and scales without developer headaches.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polyline points="4 17 10 11 4 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="12" y1="19" x2="20" y2="19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: 'Accelerated Delivery',
      desc: 'Using EAS (Expo Application Services) pipelines to continuously share TestFlight and Android betas, keeping feedback loops tight and fast.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Scalable Architectures',
      desc: 'Structuring offline-first caches, robust database models, and modular state management designed to scale as users grow.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="2.5"/>
          <rect x="2" y="14" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="2.5"/>
          <line x1="6" y1="10" x2="6" y2="14" stroke="currentColor" strokeWidth="2.5"/>
          <line x1="18" y1="10" x2="18" y2="14" stroke="currentColor" strokeWidth="2.5"/>
        </svg>
      )
    },
    {
      title: 'UI/UX Design Fidelity',
      desc: 'Bridging the design-to-development divide by respecting Figma layouts, typography scales, and building native 60fps micro-animations.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2.5"/>
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" stroke="currentColor" strokeWidth="2.5"/>
        </svg>
      )
    },
    {
      title: 'Transparent Communication',
      desc: 'Providing weekly milestones, Loom walkthroughs, and clear documentation. No guessing game about the status of your app.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <section className="social-proof-section section-pad">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Trust</span>
          <h2 className="section-title">Why Clients Choose Me</h2>
          <p className="section-sub">
            Engineering isn't just about compiling code—it's about collaboration, speed, 
            and delivering high-value products.
          </p>
        </div>

        {/* Benefits Bento-Style Layout */}
        <div className="social-proof-grid">
          {benefitCards.map((card, idx) => (
            <div key={idx} className="benefit-card card-hover-effect reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div className="benefit-icon-container">
                {card.icon}
              </div>
              <h3 className="benefit-card-title">{card.title}</h3>
              <p className="benefit-card-desc">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
