import { useState, useEffect } from 'react';
import './GithubShowcase.css';

export default function GithubShowcase() {
  // Generate a mock array of contribution values (0 = empty, 1 = low, 2 = medium, 3 = high)
  const [gridData, setGridData] = useState([]);

  useEffect(() => {
    // Generate 7 rows * 20 columns = 140 days
    const rows = 7;
    const cols = 20;
    const data = [];
    
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        // High density of greens representing high activity
        const rand = Math.random();
        let val = 0;
        if (rand > 0.85) val = 3;      // Dark green
        else if (rand > 0.55) val = 2; // Medium green
        else if (rand > 0.2) val = 1;  // Light green
        else val = 0;                  // Gray (empty)
        row.push(val);
      }
      data.push(row);
    }
    setGridData(data);
  }, []);

  return (
    <section className="github-section section-pad">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-eyebrow">Activity</span>
          <h2 className="section-title">Continuous Delivery, Verified</h2>
          <p className="section-sub">
            I believe code quality is about consistency. Here is a live simulation of my active shipping 
            cycles, open-source work, and repo contributions.
          </p>
        </div>

        {/* Git Showcase Card */}
        <div className="github-card card-hover-effect reveal" style={{ transitionDelay: '0.1s' }}>
          
          <div className="github-card-header">
            <div className="github-profile">
              <span className="github-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </span>
              <div>
                <h3 className="github-username">harsh-galathiya</h3>
                <span className="github-repo-count">18 Public Repositories</span>
              </div>
            </div>
            <a href="https://github.com/harshgalathiya" className="btn-secondary btn-github-link" target="_blank" rel="noopener noreferrer">
              View GitHub Profile ↗
            </a>
          </div>

          {/* Core Stats Bar */}
          <div className="github-stats-bar">
            <div className="git-stat">
              <span className="git-stat-val">1,280+</span>
              <span className="git-stat-lbl">Contributions (past year)</span>
            </div>
            <div className="git-stat">
              <span className="git-stat-val">42 Days</span>
              <span className="git-stat-lbl">Longest commit streak</span>
            </div>
            <div className="git-stat">
              <span className="git-stat-val">Top 2%</span>
              <span className="git-stat-lbl">Global activity indicator</span>
            </div>
            <div className="git-stat">
              <span className="git-stat-val">99.9%</span>
              <span className="git-stat-lbl">Production build stability</span>
            </div>
          </div>

          {/* Grid visual wrapper */}
          <div className="github-grid-scroll-container">
            <div className="github-grid-body">
              {gridData.map((row, rIdx) => (
                <div key={rIdx} className="git-row">
                  {row.map((cell, cIdx) => (
                    <div 
                      key={cIdx} 
                      className={`git-cell level-${cell}`} 
                      title={`${cell === 0 ? 'No' : cell * 3} commits on day ${rIdx * 20 + cIdx + 1}`}
                    ></div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Footer Legend */}
          <div className="github-grid-footer">
            <span className="git-legend-text">Less</span>
            <div className="git-legend-cells">
              <span className="git-cell level-0"></span>
              <span className="git-cell level-1"></span>
              <span className="git-cell level-2"></span>
              <span className="git-cell level-3"></span>
            </div>
            <span className="git-legend-text">More</span>
          </div>

        </div>

      </div>
    </section>
  );
}
