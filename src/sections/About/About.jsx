import './About.css';
import workspaceImg from '../../assets/about_workspace.png';

export default function About() {
  return (
    <section id="about" className="about-section section-pad">
      <div className="container about-grid">
        
        {/* Left Side: Professional Graphic / Avatar */}
        <div className="about-visual reveal">
          <div className="about-image-wrapper">
            <div className="about-glow-backdrop"></div>
            <img src={workspaceImg} alt="Harsh's Workspace" className="about-photo" />
            
            {/* Overlay stats card */}
            <div className="about-overlay-card">
              <span className="overlay-icon">🏆</span>
              <div>
                <h4 className="overlay-title">High Performance</h4>
                <p className="overlay-desc">60fps animations & seamless transitions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Human story */}
        <div className="about-content">
          <span className="section-eyebrow reveal" style={{ transitionDelay: '0.1s' }}>My Journey</span>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.2s' }}>
            Obsessed with the Details That <span className="text-gradient">Users Feel</span>
          </h2>
          
          <div className="about-text-wrapper reveal" style={{ transitionDelay: '0.3s' }}>
            <p className="about-text">
              My path as a developer is defined by a simple belief: the best products don't just solve problems—they feel incredible to use. Over the last <strong>2.6+ years</strong>, I've collaborated with founders and engineering teams to transform raw design mockups into polished, production-grade applications that scale to thousands of users.
            </p>
            <p className="about-text">
              I specialize in the <strong>React Native and Expo</strong> ecosystems, building with clean architectures that allow for rapid product iterations without compromising on speed or quality. I focus on bridging the gap between high-fidelity Figma designs and production-grade code.
            </p>
            <p className="about-text">
              To me, fluid 60fps animations, intuitive gesture responsiveness, and solid offline capabilities aren't "nice-to-haves"—they are key trust builders that define product quality and keep users coming back.
            </p>
            <p className="about-text">
              Whether I'm optimizing screen rendering paths, configuring robust Firestore pipelines with offline queues, or orchestrating automated EAS deployment workflows, I build with a dedication to software design, clean code architecture, and long-term codebase longevity.
            </p>
          </div>

          {/* Quick core values list */}
          <div className="about-core-values reveal" style={{ transitionDelay: '0.4s' }}>
            <div className="value-item">
              <span className="value-bullet"></span>
              <span>Design-driven engineering</span>
            </div>
            <div className="value-item">
              <span className="value-bullet"></span>
              <span>Clean, documented codebase</span>
            </div>
            <div className="value-item">
              <span className="value-bullet"></span>
              <span>Fast iterations, solid architectures</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
