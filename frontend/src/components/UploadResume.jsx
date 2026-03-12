import { useState, useRef } from 'react'
import axios from 'axios'
import './UploadResume.css'

export default function UploadResume({ onUploadSuccess }) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const inputRef = useRef()

  const handleFile = async (file) => {
    if (!file || !file.name.endsWith('.pdf')) {
      setError('Please upload a PDF file only.')
      return
    }
    setUploading(true); setResult(null); setError(null)
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await axios.post('/api/upload-resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setResult(res.data)
      // Notify parent to refresh profiles and switch to new profile
      if (onUploadSuccess) {
        onUploadSuccess(res.data.profile_id)
      }
    } catch (e) {
      setError(e.response?.data?.detail || 'Upload failed. Is the backend running?')
    }
    setUploading(false)
  }

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  return (
    <div className="upload">
      <div className="section-header">
        <span className="section-num">04</span>
        <h2 className="section-title">Upload Resume</h2>
        <p className="section-sub">Upload a PDF resume to parse and preview it here</p>
      </div>

      <div className="upload__layout">
        <div
          className={`upload__zone ${dragging ? 'upload__zone--dragging' : ''} ${uploading ? 'upload__zone--loading' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef} type="file" accept=".pdf"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {uploading ? (
            <div className="upload__loading">
              <div className="spinner"/>
              <p>Parsing resume...</p>
            </div>
          ) : (
            <div className="upload__prompt">
              <div className="upload__icon">📄</div>
              <p className="upload__title">Drop your PDF here</p>
              <p className="upload__sub">or click to browse files</p>
              <span className="tag accent" style={{marginTop:'12px'}}>PDF only</span>
            </div>
          )}
        </div>

        <div className="upload__right">
          {error && (
            <div className="upload__error animate-fade-up">
              <span>⚠️</span> {error}
            </div>
          )}

          {result && (
            <div className="upload__result animate-fade-up">
              <div className="upload__result-header">
                <span>✅</span>
                <strong>Successfully Parsed</strong>
              </div>
              <div className="upload__result-meta">
                <div className="upload__result-row">
                  <span>Filename</span>
                  <span>{result.filename}</span>
                </div>
                <div className="upload__result-row">
                  <span>Pages</span>
                  <span>{result.pages}</span>
                </div>
              </div>
              <div className="upload__preview">
                <p className="upload__preview-label">Content Preview</p>
                <pre className="upload__preview-text">{result.text_preview}</pre>
              </div>
            </div>
          )}

          {!result && !error && (
            <div className="upload__info">
              <h3>How it works</h3>
              <div className="upload__steps">
                {[
                  ['01', 'Upload a PDF resume file'],
                  ['02', 'Backend parses with PyPDF2'],
                  ['03', 'Text extracted & stored in SQLite'],
                  ['04', 'Preview appears here instantly'],
                ].map(([n, t]) => (
                  <div key={n} className="upload__step">
                    <span className="upload__step-num">{n}</span>
                    <span className="upload__step-text">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
