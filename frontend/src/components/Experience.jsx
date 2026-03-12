import { useState } from 'react'
import './Experience.css'

export default function Experience({ data }) {
  const [activeJob, setActiveJob] = useState(0)
  const [activePosition, setActivePosition] = useState(0)

  if (!data || data.length === 0) {
    return (
      <div className="exp">
        <div className="section-header">
          <span className="section-num">01</span>
          <h2 className="section-title">Experience</h2>
          <p className="section-sub">No experience data available</p>
        </div>
        <div style={{padding: '40px', textAlign: 'center', color: 'var(--text3)'}}>
          <p>No work experience has been added to this profile yet.</p>
        </div>
      </div>
    )
  }

  const job = data[activeJob]
  const position = job?.positions?.[activePosition]

  const techColors = ['accent', 'purple', 'green', 'gold']

  return (
    <div className="exp">
      <div className="section-header">
        <span className="section-num">01</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-sub">Professional work history</p>
      </div>

      <div className="exp__layout">
        {/* Left sidebar - companies */}
        <div className="exp__sidebar">
          {data.map((job, i) => (
            <button
              key={job.id}
              className={`exp__company-btn ${activeJob === i ? 'exp__company-btn--active' : ''}`}
              onClick={() => { setActiveJob(i); setActivePosition(0) }}
            >
              <div className="exp__company-dot"/>
              <div className="exp__company-info">
                <span className="exp__company-name">{job.company}</span>
                <span className="exp__company-period">{job.period}</span>
              </div>
              <span className={`exp__level-badge exp__level-badge--${job.level}`}>
                {job.level}
              </span>
            </button>
          ))}

          {/* Timeline connector */}
          <div className="exp__timeline-line"/>
        </div>

        {/* Middle - position tabs */}
        <div className="exp__positions">
          <div className="exp__pos-tabs">
            {job?.positions?.map((pos, i) => (
              <button
                key={i}
                className={`exp__pos-tab ${activePosition === i ? 'exp__pos-tab--active' : ''}`}
                onClick={() => setActivePosition(i)}
              >
                <span className="exp__pos-tab-title">{pos.title}</span>
                <span className="exp__pos-tab-client">{pos.client}</span>
                <span className="exp__pos-tab-period">{pos.period}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right - details */}
        <div className="exp__detail">
          {position && (
            <div key={`${activeJob}-${activePosition}`} className="exp__detail-inner animate-fade-up">
              <div className="exp__detail-header">
                <div>
                  <h3 className="exp__detail-title">{position.title}</h3>
                  <p className="exp__detail-client">@ {position.client}</p>
                </div>
                <span className="exp__detail-period">{position.period}</span>
              </div>

              <div className="exp__highlights">
                {position?.highlights?.map((h, i) => (
                  <div key={i} className="exp__highlight" style={{ animationDelay: `${i * 0.08}s` }}>
                    <div className="exp__highlight-arrow">→</div>
                    <p>{h}</p>
                  </div>
                ))}
              </div>

              <div className="exp__tech">
                <p className="exp__tech-label">Technologies Used</p>
                <div className="exp__tech-list">
                  {position?.tech?.map((t, i) => (
                    <span key={t} className={`tag ${techColors[i % techColors.length]}`}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
