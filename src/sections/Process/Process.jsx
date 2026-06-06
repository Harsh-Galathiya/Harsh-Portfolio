import './Process.css';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Architecture',
      desc: 'Defining core mobile product requirements, user workflows, database structures, and selecting the optimal React Native/Expo architecture.',
      deliverables: [
        'Architecture specification doc',
        'Technical stack selection',
        'Feature roadmap & timeline'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <line x1="11" y1="8" x2="11" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      num: '02',
      title: 'UI/UX & Animation Design',
      desc: 'Creating high-fidelity screen mockups and designing interactive micro-animations tailored specifically for native touch interactions.',
      deliverables: [
        'Interactive Figma prototype',
        'Mobile design system guidelines',
        'Key gesture & transition plans'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      num: '03',
      title: 'Production Development',
      desc: 'Writing clean, typed TypeScript code, implementing state management, integrating Firebase/APIs, and optimizing screen layouts for a steady 60fps.',
      deliverables: [
        'TypeScript GitHub codebase',
        'TestFlight & Play Store betas',
        'Integration of APIs & databases'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="14" y1="4" x2="10" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      num: '04',
      title: 'Launch & Deployment',
      desc: 'Handling App Store and Google Play deployment, setting up EAS OTA update channels, and verifying analytics integrations.',
      deliverables: [
        'Live App Store release',
        'EAS build & updates config',
        'Codebase handover docs'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <section id="process" className="process-section section-pad">
      <div className="container">
        
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Workflow</span>
          <h2 className="section-title">The Development Process</h2>
          <p className="section-sub">
            A reliable, highly structured engineering methodology ensuring speed, security, and quality 
            at every phase of the app lifecycle.
          </p>
        </div>

        {/* Process Timeline Visual Grid */}
        <div className="process-timeline-wrapper">
          <div className="timeline-line"></div>
          
          <div className="process-grid-layout">
            {steps.map((step, idx) => (
              <div key={idx} className="process-item reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
                
                {/* Visual Step Marker */}
                <div className="step-marker-container">
                  <div className="step-marker-ring">
                    <div className="step-marker-dot">
                      {step.icon}
                    </div>
                  </div>
                  <span className="step-number-pill">{step.num}</span>
                </div>

                {/* Step Content */}
                <div className="step-card card-hover-effect">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.desc}</p>
                  
                  {/* Step Deliverables */}
                  <div className="step-deliverables">
                    <span className="deliverables-heading">Deliverables:</span>
                    <ul className="deliverables-list">
                      {step.deliverables.map((del, dIdx) => (
                        <li key={dIdx} className="deliverable-item">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="check-icon">
                            <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
