import './Services.css';

export default function Services() {
  const servicesList = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 6h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Cross-Platform Development',
      badge: 'React Native & Expo',
      problem: 'Developing separate native iOS and Android apps is expensive, slow to update, and doubles maintenance overhead.',
      solution: 'Build a single, high-fidelity codebase using React Native and Expo that shares 90%+ code while maintaining native performance.',
      outcome: '50% reduction in development costs and 2x faster feature shipping to both stores simultaneously.'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" stroke="currentColor" strokeWidth="2"/>
          <path d="M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M19.07 4.93l-4.24 4.24M9.17 14.83l-4.24 4.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'UI/UX Engineering',
      badge: '60FPS Gestures & Animations',
      problem: 'Many mobile apps feel sluggish, static, and cheap because they lack fluid micro-interactions and touch responsiveness.',
      solution: 'Implement clean gesture-driven interfaces with Reanimated and Gesture Handler, optimizing rendering paths for native speed.',
      outcome: 'Silky smooth, high-fidelity interactions that feel premium, boosting user engagement and store ratings.'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="2"/>
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="currentColor" strokeWidth="2"/>
          <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Backend & Cloud Integration',
      badge: 'Firebase & Scalable APIs',
      problem: 'Apps fail when databases are slow, security is weak, or offline mode fails to sync user changes properly.',
      solution: 'Configure robust databases with offline caching, secure authentication flows, and real-time syncing using Firebase or custom REST/GraphQL APIs.',
      outcome: 'A rock-solid backend architecture that handles offline sync seamlessly and scales effortlessly as your user base grows.'
    }
  ];

  return (
    <section id="services" className="services-section section-pad">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Services</span>
          <h2 className="section-title">Solve Problems, Create Outcomes</h2>
          <p className="section-sub">
            I don't just write code. I build performant mobile solutions that resolve core product challenges 
            and deliver measurable results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesList.map((srv, idx) => (
            <div key={idx} className="service-card card-hover-effect reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div className="service-card-header">
                <div className="service-icon-box">
                  {srv.icon}
                </div>
                <span className="service-badge-tag">{srv.badge}</span>
              </div>

              <h3 className="service-card-title">{srv.title}</h3>

              <div className="service-details">
                <div className="detail-row">
                  <span className="detail-label text-gradient">PROBLEM</span>
                  <p className="detail-text">{srv.problem}</p>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label text-gradient-purple">SOLUTION</span>
                  <p className="detail-text">{srv.solution}</p>
                </div>
                
                <div className="detail-row highlight-row">
                  <span className="detail-label label-outcome">OUTCOME</span>
                  <p className="detail-text text-highlight">{srv.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
