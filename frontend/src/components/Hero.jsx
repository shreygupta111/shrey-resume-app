import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero({ profile, stats }) {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(79,158,255,${p.opacity})`
        ctx.fill()
      })
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(79,158,255,${0.06 * (1 - d / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  const sectors = stats?.sectors || []
  
  if (!profile || !stats) {
    return <div className="hero"><p style={{color: 'var(--text3)', textAlign: 'center', padding: '100px 20px'}}>Loading profile...</p></div>
  }

  const displayName = profile.name || 'Professional'
  const nameParts = displayName.split(' ')
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  return (
    <div className="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      
      <div className="hero__content">
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for opportunities
          </div>

          <div className="hero__title-block">
            <p className="hero__greeting">Hello, I'm</p>
            <h1 className="hero__name">
              {firstName}{lastName && <><br/>{lastName}</>}
            </h1>
            <div className="hero__title-bar">
              <span className="hero__title-line" />
              <span className="hero__role">{profile.title || 'Professional'}</span>
            </div>
          </div>

          <p className="hero__summary">{profile.summary || 'No summary available.'}</p>

          <div className="hero__meta">
            {profile.location && (
              <div className="hero__meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {profile.location}
              </div>
            )}
            {profile.email && (
              <div className="hero__meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                {profile.email}
              </div>
            )}
            {profile.linkedin && (
              <div className="hero__meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                {profile.linkedin}
              </div>
            )}
          </div>

          <div className="hero__cta">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="hero__btn hero__btn--primary">
                Get In Touch
              </a>
            )}
            {profile.linkedin && (
              <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer" className="hero__btn hero__btn--secondary">
                LinkedIn Profile
              </a>
            )}
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__card">
            <div className="hero__card-header">
              <span className="hero__card-dot hero__card-dot--red"/>
              <span className="hero__card-dot hero__card-dot--yellow"/>
              <span className="hero__card-dot hero__card-dot--green"/>
              <span className="hero__card-label">profile.json</span>
            </div>
            <div className="hero__card-body">
              <div className="hero__stats-grid">
                <div className="hero__stat">
                  <span className="hero__stat-num">{stats.years_experience || 0}+</span>
                  <span className="hero__stat-label">Years Experience</span>
                </div>
                <div className="hero__stat">
                  <span className="hero__stat-num">{stats.clients_served || 0}+</span>
                  <span className="hero__stat-label">Clients Served</span>
                </div>
                <div className="hero__stat">
                  <span className="hero__stat-num">{stats.certifications || 0}</span>
                  <span className="hero__stat-label">Certifications</span>
                </div>
                <div className="hero__stat">
                  <span className="hero__stat-num">{stats.technologies || 0}+</span>
                  <span className="hero__stat-label">Technologies</span>
                </div>
              </div>

              {sectors.length > 0 && (
                <>
                  <div className="hero__divider"/>
                  <div className="hero__sectors">
                    <p className="hero__sectors-label">Industry Sectors</p>
                    <div className="hero__sectors-list">
                      {sectors.map(s => (
                        <span key={s} className="tag accent">{s}</span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {profile.company && (
                <>
                  <div className="hero__divider"/>
                  <div className="hero__company">
                    <span className="hero__company-label">Current</span>
                    <span className="hero__company-name">{profile.company}</span>
                    <span className="hero__company-period">Sep 2019 – Present</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Floating skill pills */}
          <div className="hero__float hero__float--1"><span className="tag green">Agentic AI</span></div>
          <div className="hero__float hero__float--2"><span className="tag purple">Blue Prism</span></div>
          <div className="hero__float hero__float--3"><span className="tag accent">watsonx</span></div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line"/>
        <span>Scroll to explore</span>
      </div>
    </div>
  )
}
