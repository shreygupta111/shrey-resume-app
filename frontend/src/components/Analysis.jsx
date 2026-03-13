import { useEffect } from 'react'
import './Analysis.css'

export default function Analysis({ data, onView }) {
  useEffect(() => {
    if (onView) onView()
  }, [onView])

  if (!data) {
    return (
      <div className="analysis">
        <div className="section-header">
          <span className="section-num">05</span>
          <h2 className="section-title">AI Analysis</h2>
          <p className="section-sub">No analysis data available</p>
        </div>
        <div style={{padding: '40px', textAlign: 'center', color: 'var(--text3)'}}>
          <p>AI analysis will appear here after uploading a resume.</p>
        </div>
      </div>
    )
  }

  const { profile_score, score_breakdown, key_strengths, market_gaps, recommendations, summary } = data

  // Determine score color and rating
  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--accent3)'
    if (score >= 60) return 'var(--accent)'
    if (score >= 40) return 'var(--gold)'
    return 'var(--text3)'
  }

  const getScoreRating = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Strong'
    if (score >= 40) return 'Good'
    return 'Developing'
  }

  return (
    <div className="analysis">
      <div className="section-header">
        <span className="section-num">05</span>
        <h2 className="section-title">AI Analysis</h2>
        <p className="section-sub">Intelligent insights for recruiters</p>
      </div>

      <div className="analysis__layout">
        {/* Profile Score Card */}
        <div className="analysis__score-card">
          <div className="analysis__score-header">
            <span className="analysis__score-label">Profile Score</span>
            <span className="analysis__score-badge" style={{background: `${getScoreColor(profile_score)}20`, color: getScoreColor(profile_score)}}>
              {getScoreRating(profile_score)}
            </span>
          </div>
          
          <div className="analysis__score-display">
            <div className="analysis__score-circle" style={{borderColor: getScoreColor(profile_score)}}>
              <span className="analysis__score-num" style={{color: getScoreColor(profile_score)}}>{profile_score}</span>
              <span className="analysis__score-max">/100</span>
            </div>
          </div>

          <div className="analysis__score-breakdown">
            <p className="analysis__breakdown-title">Score Breakdown</p>
            {Object.entries(score_breakdown || {}).map(([category, score]) => (
              <div key={category} className="analysis__breakdown-item">
                <span className="analysis__breakdown-label">{category}</span>
                <span className="analysis__breakdown-score">{score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        {summary && (
          <div className="analysis__summary-card">
            <div className="analysis__card-header">
              <span className="analysis__card-icon">📋</span>
              <h3 className="analysis__card-title">Executive Summary</h3>
            </div>
            <p className="analysis__summary-text">{summary}</p>
          </div>
        )}

        {/* Key Strengths */}
        {key_strengths && key_strengths.length > 0 && (
          <div className="analysis__strengths-card">
            <div className="analysis__card-header">
              <span className="analysis__card-icon">💪</span>
              <h3 className="analysis__card-title">Key Strengths</h3>
              <span className="analysis__count-badge">{key_strengths.length}</span>
            </div>
            <div className="analysis__strengths-grid">
              {key_strengths.map((strength, i) => (
                <div key={i} className="analysis__strength-item animate-fade-up" style={{animationDelay: `${i * 0.1}s`}}>
                  <span className="analysis__strength-icon">{strength.icon}</span>
                  <div className="analysis__strength-content">
                    <h4 className="analysis__strength-title">{strength.title}</h4>
                    <p className="analysis__strength-desc">{strength.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Market Gaps */}
        {market_gaps && market_gaps.length > 0 && (
          <div className="analysis__gaps-card">
            <div className="analysis__card-header">
              <span className="analysis__card-icon">🎯</span>
              <h3 className="analysis__card-title">Market Opportunities</h3>
              <span className="analysis__count-badge">{market_gaps.length}</span>
            </div>
            <div className="analysis__gaps-list">
              {market_gaps.map((gap, i) => (
                <div key={i} className="analysis__gap-item animate-fade-up" style={{animationDelay: `${i * 0.1}s`}}>
                  <div className="analysis__gap-header">
                    <span className="analysis__gap-icon">{gap.icon}</span>
                    <div className="analysis__gap-info">
                      <h4 className="analysis__gap-title">{gap.category}</h4>
                      <span className={`analysis__gap-priority analysis__gap-priority--${gap.priority.toLowerCase()}`}>
                        {gap.priority} Priority
                      </span>
                    </div>
                  </div>
                  <p className="analysis__gap-desc">{gap.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {recommendations && recommendations.length > 0 && (
          <div className="analysis__recommendations-card">
            <div className="analysis__card-header">
              <span className="analysis__card-icon">💡</span>
              <h3 className="analysis__card-title">Recommendations</h3>
            </div>
            <div className="analysis__recommendations-list">
              {recommendations.map((rec, i) => (
                <div key={i} className="analysis__recommendation-item animate-fade-up" style={{animationDelay: `${i * 0.1}s`}}>
                  <span className="analysis__rec-bullet">→</span>
                  <p className="analysis__rec-text">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Made with Bob
