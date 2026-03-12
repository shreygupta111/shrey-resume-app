import './Education.css'

export default function Education({ data }) {
  return (
    <div className="edu">
      <div className="section-header">
        <span className="section-num">03</span>
        <h2 className="section-title">Education</h2>
        <p className="section-sub">Academic foundation in computing and software engineering</p>
      </div>

      <div className="edu__grid">
        {data.map((edu, i) => (
          <div key={i} className="edu__card">
            <div className="edu__card-top">
              <div className="edu__degree-icon">{i === 0 ? '🎓' : '📚'}</div>
              <div className="edu__badge-row">
                {edu.distinction && <span className="tag gold">Distinction</span>}
                <span className="tag green">{edu.grade}</span>
              </div>
            </div>

            <h3 className="edu__degree">{edu.degree}</h3>
            <p className="edu__institution">{edu.institution}</p>
            <p className="edu__period">{edu.period}</p>

            <div className="edu__card-footer">
              <div className="edu__gpa-bar">
                <div className="edu__gpa-fill" style={{ width: edu.grade.includes('%') ? edu.grade : '90%' }}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
