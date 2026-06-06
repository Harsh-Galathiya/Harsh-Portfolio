import { useEffect, useState, useRef } from 'react';
import './Metrics.css';

export default function Metrics() {
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [commitment, setCommitment] = useState(0);
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          
          // Animate Years (0 to 2.6)
          let yVal = 0;
          const yInterval = setInterval(() => {
            yVal += 0.2;
            if (yVal >= 2.6) {
              setYears(2.6);
              clearInterval(yInterval);
            } else {
              setYears(parseFloat(yVal.toFixed(1)));
            }
          }, 80);

          // Animate Projects (0 to 15)
          let pVal = 0;
          const pInterval = setInterval(() => {
            pVal += 1;
            if (pVal >= 15) {
              setProjects(15);
              clearInterval(pInterval);
            } else {
              setProjects(pVal);
            }
          }, 60);

          // Animate Clients (0 to 5)
          let cVal = 0;
          const cInterval = setInterval(() => {
            cVal += 1;
            if (cVal >= 5) {
              setClients(5);
              clearInterval(cInterval);
            } else {
              setClients(cVal);
            }
          }, 150);

          // Animate Commitment (0 to 100)
          let comVal = 0;
          const comInterval = setInterval(() => {
            comVal += 5;
            if (comVal >= 100) {
              setCommitment(100);
              clearInterval(comInterval);
            } else {
              setCommitment(comVal);
            }
          }, 50);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="metrics-section section-pad">
      <div className="container">
        <div className="metrics-grid">
          
          {/* Stat 1 */}
          <div className="metric-card reveal">
            <div className="stat-number text-gradient-purple">{years}+</div>
            <div className="stat-divider"></div>
            <h3 className="stat-label">Years Experience</h3>
            <p className="stat-desc">Building production mobile solutions.</p>
          </div>

          {/* Stat 2 */}
          <div className="metric-card reveal" style={{ transitionDelay: '0.1s' }}>
            <div className="stat-number text-gradient">{projects}+</div>
            <div className="stat-divider"></div>
            <h3 className="stat-label">Projects Built</h3>
            <p className="stat-desc">From clean MVPs to scaling store apps.</p>
          </div>

          {/* Stat 3 */}
          <div className="metric-card reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="stat-number text-gradient-purple">{clients}+</div>
            <div className="stat-divider"></div>
            <h3 className="stat-label">Happy Clients</h3>
            <p className="stat-desc">Founders & businesses trust my delivery.</p>
          </div>

          {/* Stat 4 */}
          <div className="metric-card reveal" style={{ transitionDelay: '0.3s' }}>
            <div className="stat-number text-gradient">{commitment}%</div>
            <div className="stat-divider"></div>
            <h3 className="stat-label">Commitment</h3>
            <p className="stat-desc">Direct communications & clean codes.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
