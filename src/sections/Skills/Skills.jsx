import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Engineering',
      skills: [
        { 
          name: 'React Native', 
          desc: 'Primary framework. Core component lifecycles, native bridging, & bundle splitting.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="2" fill="currentColor"/>
              <ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="currentColor" strokeWidth="2" transform="rotate(30 12 12)"/>
              <ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="currentColor" strokeWidth="2" transform="rotate(90 12 12)"/>
              <ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="currentColor" strokeWidth="2" transform="rotate(150 12 12)"/>
            </svg>
          )
        },
        { 
          name: 'Expo Ecosystem', 
          desc: 'App workflow management: EAS builds, updates, notifications, & local client configuration.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 22h20L12 2zm0 4.23L19.27 20H4.73L12 6.23z" fill="currentColor"/>
            </svg>
          )
        },
        { 
          name: 'TypeScript', 
          desc: 'Robust typing, strict interfaces, generics, and compiler enforcement for clean mobile files.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M9 9h4M11 9v8M17 12c0-1.5-1.5-1.5-1.5-1.5S14 11 14 13.5s1.5 3 1.5 3 1.5-1 1.5-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        },
        { 
          name: 'JavaScript (ES6+)', 
          desc: 'Advanced closures, async/await, array pipelines, dynamic event loops, and engine profiling.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M15 15c0 1.5-1 2-2.5 2s-2.5-1-2.5-2.5M10 9v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        }
      ]
    },
    {
      title: 'Backend & Cloud',
      skills: [
        { 
          name: 'Firebase Stack', 
          desc: 'Firestore architectures, Cloud Functions, real-time security rules, cloud messaging, & auth pipelines.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3.5 10.5 12 22l8.5-11.5L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 7l-5 5h10l-5-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        },
        { 
          name: 'Node.js Core', 
          desc: 'Scalable service endpoints, event loop profiling, file utilities, & backend script tooling.',
          level: 4,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="2 7 12 12 22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="12" x2="12" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        },
        { 
          name: 'RESTful APIs', 
          desc: 'Efficient endpoint integration, response validation schemas, token management, & connection queues.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 17l4-4-4-4M7 7l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="21" y1="13" x2="3" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )
        },
        { 
          name: 'GraphQL', 
          desc: 'Type schema definitions, Apollo Client configuration, optimistic updates, and query optimization.',
          level: 4,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
            </svg>
          )
        }
      ]
    },
    {
      title: 'Tools & Infrastructure',
      skills: [
        { 
          name: 'Git Versioning', 
          desc: 'Agile team workflows, branch merges, conflict resolutions, and CI/CD version controls.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
              <line x1="6" y1="9" x2="6" y2="15" stroke="currentColor" strokeWidth="2"/>
              <path d="M18 15V9a4 4 0 0 0-4-4H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        },
        { 
          name: 'Figma UI/UX', 
          desc: 'Figma component extraction, layout audits, design library guides, and asset formatting.',
          level: 4,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3h3v5h-3A2.5 2.5 0 0 1 5 5.5zM5 13a2.5 2.5 0 0 1 2.5-2.5h3v5h-3A2.5 2.5 0 0 1 5 13zM10.5 3h3.5a2.5 2.5 0 0 1 2.5 2.5V8h-6V3zM10.5 13a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-5 0v-.5c0-1.38 1.12-2.5 2.5-2.5zM16.5 10.5A2.5 2.5 0 0 1 19 13v.5a2.5 2.5 0 0 1-5 0V10.5h2.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )
        },
        { 
          name: 'VS Code Editor', 
          desc: 'Custom workflows: ESLint configurations, snippet macros, debugging integrations, & workspace syncs.',
          level: 5,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2"/>
            </svg>
          )
        },
        { 
          name: 'Android Studio', 
          desc: 'Simulators, logcat diagnostics, gradle profiles, and native Kotlin code bridge files.',
          level: 4,
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 18H8m8-4H8m8-4H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )
        }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section section-pad">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">My Technical Toolkit</h2>
          <p className="section-sub">
            A specialized collection of modern development frameworks, cloud infrastructures, 
            and engineering tools.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="skills-categories-grid">
          {skillCategories.map((cat, catIdx) => (
            <div key={catIdx} className="skills-category-column reveal" style={{ transitionDelay: `${catIdx * 0.1}s` }}>
              <h3 className="category-column-title">{cat.title}</h3>
              
              <div className="skills-list">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-card card-hover-effect">
                    <div className="skill-header">
                      <div className="skill-icon-wrapper">
                        {skill.icon}
                      </div>
                      <div className="skill-meta">
                        <span className="skill-name">{skill.name}</span>
                        
                        {/* Proficiency Indicator Dots */}
                        <div className="proficiency-dots">
                          {[...Array(5)].map((_, dotIdx) => (
                            <span 
                              key={dotIdx} 
                              className={`prof-dot ${dotIdx < skill.level ? 'filled' : ''}`}
                            ></span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <p className="skill-card-desc">{skill.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
