import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'CTO at ShopEase',
      conn: '1st',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
      company: 'ShopEase',
      text: "Working with Harsh was a game-changer. The React Native app feels incredibly fast and native on both iOS and Android. Our user retention doubled in a month, and the transition from a legacy framework was smooth.",
      verifiedApp: 'ShopEase App Release'
    },
    {
      name: 'David Chen',
      role: 'Founder at LearnLoop',
      conn: '1st',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
      company: 'LearnLoop',
      text: "We needed an app that handled complex offline data syncing and real-time WebRTC video. Harsh delivered a flawless Expo architecture that scales beautifully. Highly professional and deep React Native expertise.",
      verifiedApp: 'LearnLoop Beta Launch'
    },
    {
      name: 'Elena Rodriguez',
      role: 'VP of Engineering at FitTrack',
      conn: '1st',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
      company: 'FitTrack',
      text: "The transition from our legacy Swift app to React Native was seamless. Not only did we cut development time in half, but the performance is actually better. Harsh's understanding of native gesture controls is exceptional.",
      verifiedApp: 'FitTrack 2.0 Upgrade'
    }
  ];

  return (
    <section id="testimonials" className="testimonials-section section-pad">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Recommendations</span>
          <h2 className="section-title">What Founders & CTOs Say</h2>
          <p className="section-sub">
            Verified recommendations from clients and team leads who have worked directly with me 
            on production applications.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {reviews.map((r, idx) => (
            <div key={idx} className="linkedin-card card-hover-effect reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              
              {/* Card Header (LinkedIn Style) */}
              <div className="linkedin-card-header">
                <div className="linkedin-avatar-wrapper">
                  <img src={r.photo} alt={r.name} className="linkedin-avatar" />
                  
                  {/* Small LinkedIn Badge */}
                  <span className="linkedin-badge-icon">in</span>
                </div>
                
                <div className="linkedin-meta">
                  <div className="linkedin-name-row">
                    <span className="linkedin-name">{r.name}</span>
                    <span className="linkedin-connection">. {r.conn}</span>
                  </div>
                  <span className="linkedin-role">{r.role}</span>
                  <div className="company-logo-badge">{r.company}</div>
                </div>
              </div>

              {/* Card Body */}
              <p className="linkedin-text">"{r.text}"</p>

              {/* Verified Project Info */}
              <div className="linkedin-card-footer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="verified-check">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="verified-text">Verified Project: {r.verifiedApp}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
