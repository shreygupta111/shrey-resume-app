import { useState } from 'react'
import './Skills.css'

const CATEGORY_META = {
  ai_ml:       { label: 'AI & Machine Learning', color: 'purple', icon: '🤖' },
  rpa:         { label: 'RPA & Automation',       color: 'accent', icon: '⚙️' },
  programming: { label: 'Programming',            color: 'green',  icon: '💻' },
  data:        { label: 'Data & Databases',       color: 'gold',   icon: '📊' },
  cloud:       { label: 'Cloud Platforms',        color: 'accent', icon: '☁️' },
  other:       { label: 'Other Tech',             color: 'purple', icon: '🔧' },
}

export default function Skills({ data, certs }) {
  const [activeCategory, setActiveCategory] = useState('ai_ml')

  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="skills">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">Skills</h2>
          <p className="section-sub">No skills data available</p>
        </div>
        <div style={{padding: '40px', textAlign: 'center', color: 'var(--text3)'}}>
          <p>No skills have been added to this profile yet.</p>
        </div>
      </div>
    )
  }

  const categories = Object.entries(data)
  const active = data[activeCategory] || []
  const meta = CATEGORY_META[activeCategory]

  return (
    <div className="skills">
      <div className="section-header">
        <span className="section-num">02</span>
        <h2 className="section-title">Skills</h2>
        <p className="section-sub">Technologies and expertise</p>
      </div>

      <div className="skills__layout">
        <div className="skills__left">
          {/* Category tabs */}
          <div className="skills__cats">
            {categories.map(([key]) => {
              const m = CATEGORY_META[key]
              return (
                <button
                  key={key}
                  className={`skills__cat-btn ${activeCategory === key ? 'skills__cat-btn--active' : ''}`}
                  onClick={() => setActiveCategory(key)}
                >
                  <span className="skills__cat-icon">{m.icon}</span>
                  <span className="skills__cat-label">{m.label}</span>
                  <span className="skills__cat-count">{data[key].length}</span>
                </button>
              )
            })}
          </div>

          {/* Active skills */}
          <div className="skills__active-panel">
            <div className="skills__active-header">
              <span className="skills__active-icon">{meta.icon}</span>
              <span className="skills__active-title">{meta.label}</span>
            </div>
            <div className="skills__active-grid" key={activeCategory}>
              {active.map((skill, i) => (
                <div
                  key={skill}
                  className={`skills__skill-item tag ${meta.color}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="skills__right">
          <div className="skills__certs-card">
            <div className="skills__certs-header">
              <span className="skills__certs-title">Certifications</span>
              <span className="tag gold">{certs.length} total</span>
            </div>
            <div className="skills__certs-list">
              {certs.map((cert, i) => (
                <div key={i} className={`skills__cert ${cert.includes('Progress') ? 'skills__cert--wip' : ''}`}>
                  <div className="skills__cert-icon">
                    {cert.includes('Progress') ? '⏳' : '✓'}
                  </div>
                  <span className="skills__cert-name">{cert}</span>
                  {cert.includes('Progress') && (
                    <span className="skills__cert-badge">In Progress</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills summary donut-like display */}
          <div className="skills__summary-card">
            <p className="skills__summary-title">Skill Distribution</p>
            {categories.map(([key, vals]) => {
              const m = CATEGORY_META[key]
              const total = Object.values(data).flat().length
              const pct = Math.round((vals.length / total) * 100)
              return (
                <div key={key} className="skills__bar-row">
                  <span className="skills__bar-label">{m.icon} {m.label}</span>
                  <div className="skills__bar-track">
                    <div
                      className={`skills__bar-fill skills__bar-fill--${m.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="skills__bar-pct">{vals.length}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
