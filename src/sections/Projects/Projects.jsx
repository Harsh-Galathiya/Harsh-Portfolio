import './Projects.css';

export default function Projects() {
  const projectsList = [
    {
      title: 'DeliverEase',
      category: 'On-Demand Logistics & Delivery',
      storeBadges: ['App Store Live', 'Google Play Live'],
      technicalHighlights: ['SQLite Offline Sync', 'WebSocket Live Updates', '99.98% App Stability'],
      desc: 'Rebuilt a legacy native delivery system into a high-performance React Native application, unifying codebase logistics.',
      role: 'Lead Mobile Architect',
      timeline: '4 Months',
      impact: '60% faster loads & +240% driver retention',
      challenge: 'Maintaining real-time background GPS tracking and offline state syncing during driver transit across dead zones.',
      solution: 'Developed a custom geolocation queuing system using SQLite background queues that syncs batches immediately when connection returns.',
      tech: ['React Native', 'Expo', 'SQLite', 'Redux Toolkit', 'EAS Updates'],
      appUI: (
        <div className="simulated-app ui-logistics">
          <div className="app-header">
            <span className="app-title">Active Delivery</span>
            <span className="app-dot-active"></span>
          </div>
          <div className="app-body">
            <div className="map-view">
              <div className="route-line"></div>
              <span className="driver-marker">🚗</span>
              <span className="pin-marker dest-pin">📍</span>
            </div>
            <div className="delivery-card">
              <span className="del-time">Eta: 8 mins</span>
              <span className="del-name">Order #29481</span>
              <div className="del-progress-bar"><div className="del-progress" style={{ width: '70%' }}></div></div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'MedConnect',
      category: 'HIPAA-Compliant Telehealth Portal',
      storeBadges: ['HIPAA Compliant', 'App Store Live'],
      technicalHighlights: ['P2P WebRTC Streams', 'Hardware Biometrics', 'Keychain Data Encryption'],
      desc: 'Created a secure patient communication app featuring peer-to-peer WebRTC video consultations, secure chats, and biometric logins.',
      role: 'React Native Developer',
      timeline: '6 Months',
      impact: '15K+ monthly appointments & 4.9★ rating',
      challenge: 'Ensuring seamless video streams on low-tier mobile devices while fully complying with HIPAA data security policies.',
      solution: 'Configured hardware-accelerated WebRTC pipelines with adaptive bitrate rendering, plus secure face/fingerprint authentication.',
      tech: ['React Native', 'WebRTC', 'Firebase', 'Secure Store', 'Biometrics'],
      appUI: (
        <div className="simulated-app ui-health">
          <div className="app-header">
            <span className="app-title">Live Consult</span>
            <span className="app-rec-badge">REC</span>
          </div>
          <div className="app-body">
            <div className="video-grid">
              <div className="doctor-video">
                <span className="user-label">Dr. Patel</span>
              </div>
              <div className="patient-video">
                <div className="small-cam"></div>
              </div>
            </div>
            <div className="call-actions">
              <span className="call-btn btn-mute">🎙️</span>
              <span className="call-btn btn-hangup">📞</span>
              <span className="call-btn btn-chat">💬</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'PaySphere',
      category: 'Fintech Wallet & Micro-Investing',
      storeBadges: ['Google Play Featured', 'App Store Live'],
      technicalHighlights: ['React Native Skia Canvas', 'Sub-16ms Refreshes', 'AES-256 Wallet Security'],
      desc: 'Developed a micro-investment application letting users auto-invest spare transaction change into customized index portfolios.',
      role: 'Senior UI Engineer',
      timeline: '5 Months',
      impact: '$2.4M+ transacted & 99.9% crash-free stability',
      challenge: 'Rendering intensive, real-time stock/crypto charts smoothly without introducing scroll stuttering or touch delays.',
      solution: 'Utilized React Native Skia for hardware-accelerated canvas chart drawing, reducing state-update latency to sub-16ms frames.',
      tech: ['React Native', 'React Native Skia', 'TypeScript', 'REST API', 'Reanimated'],
      appUI: (
        <div className="simulated-app ui-finance">
          <div className="app-header">
            <span className="app-title">My Wallet</span>
            <span className="wallet-balance">$3,480.25</span>
          </div>
          <div className="app-body">
            <div className="chart-container">
              <svg viewBox="0 0 100 50" className="mini-chart">
                <path d="M0,40 Q25,10 50,30 T100,5" fill="none" stroke="#4F46E5" strokeWidth="2.5" />
                <path d="M0,40 Q25,10 50,30 T100,5 L100,50 L0,50 Z" fill="rgba(79, 70, 229, 0.08)" />
              </svg>
            </div>
            <div className="investment-rows">
              <div className="invest-row"><span>Round-ups</span><span className="val-green">+$4.20</span></div>
              <div className="invest-row"><span>S&P Index</span><span className="val-neutral">12.4%</span></div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="work" className="work-section section-pad">
      <div className="container">
        
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Case Studies</span>
          <h2 className="section-title">Apps That Move Metrics</h2>
          <p className="section-sub">
            Real-world products developed with rigorous engineering standards, solving actual business 
            challenges and driving growth.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="case-studies-list">
          {projectsList.map((project, idx) => (
            <div key={idx} className="case-study-item reveal" style={{ transitionDelay: `${idx * 0.15}s` }}>
              
              {/* Left Side: Mock Phone Device */}
              <div className="case-study-visual">
                <div className="phone-device-container">
                  <div className="phone-bezel">
                    <div className="phone-notch"></div>
                    <div className="phone-screen">
                      {project.appUI}
                    </div>
                    <div className="phone-home-indicator"></div>
                  </div>
                </div>
              </div>

              {/* Right Side: Case Study Content */}
              <div className="case-study-content">
                <div className="case-header-row">
                  <span className="case-category">{project.category}</span>
                  <div className="case-status-badges">
                    {project.storeBadges.map((badge, bIdx) => (
                      <span key={bIdx} className="store-badge-tag">{badge}</span>
                    ))}
                  </div>
                </div>

                <h3 className="case-title">{project.title}</h3>
                <p className="case-desc">{project.desc}</p>
                
                {/* Details Metrics Grid */}
                <div className="case-metrics">
                  <div className="metric-box">
                    <span className="m-label">My Role</span>
                    <span className="m-val">{project.role}</span>
                  </div>
                  <div className="metric-box">
                    <span className="m-label">Timeline</span>
                    <span className="m-val">{project.timeline}</span>
                  </div>
                  <div className="metric-box">
                    <span className="m-label">Impact</span>
                    <span className="m-val">{project.impact}</span>
                  </div>
                </div>

                {/* Challenge & Solution Breakdown */}
                <div className="case-breakdown">
                  <div className="breakdown-block">
                    <span className="b-label text-gradient">The Challenge</span>
                    <p className="b-text">{project.challenge}</p>
                  </div>
                  <div className="breakdown-block">
                    <span className="b-label text-gradient-purple">The Solution</span>
                    <p className="b-text">{project.solution}</p>
                  </div>
                </div>

                {/* Technical Specifications Highlights */}
                <div className="case-technical-highlights">
                  <span className="tech-highlights-title">Technical Specs:</span>
                  <div className="tech-highlights-grid">
                    {project.technicalHighlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="tech-highlight-item">
                        <span className="tech-highlight-bullet"></span>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech tags and CTA */}
                <div className="case-footer">
                  <div className="case-tech">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="tag">{t}</span>
                    ))}
                  </div>
                  
                  <a href="#contact" className="btn-secondary btn-case">
                    View Case Study
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
