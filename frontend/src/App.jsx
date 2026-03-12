import { useState, useEffect } from 'react'
import axios from 'axios'
import Hero from './components/Hero.jsx'
import Navigation from './components/Navigation.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Stats from './components/Stats.jsx'
import UploadResume from './components/UploadResume.jsx'
import './App.css'

export default function App() {
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')
  const [selectedProfileId, setSelectedProfileId] = useState(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  // Load default profile on mount
  useEffect(() => {
    loadDefaultProfile()
  }, [])

  // Load resume when profile changes
  useEffect(() => {
    if (selectedProfileId) {
      loadResume(selectedProfileId)
    }
  }, [selectedProfileId])

  const loadDefaultProfile = async () => {
    try {
      const res = await axios.get('/api/profiles/default')
      setSelectedProfileId(res.data.profile_id)
    } catch (error) {
      console.error('Failed to load default profile:', error)
      setLoading(false)
    }
  }

  const loadResume = async (profileId) => {
    setLoading(true)
    try {
      const res = await axios.get(`/api/resume?profile_id=${profileId}`)
      setResume(res.data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to load resume:', error)
      setResume(null)
      setLoading(false)
    }
  }

  const handleProfileChange = (profileId) => {
    setSelectedProfileId(profileId)
  }

  const handleUploadSuccess = (newProfileId) => {
    // Trigger profile list refresh
    setRefreshTrigger(prev => prev + 1)
    // Switch to the newly uploaded profile
    if (newProfileId) {
      setSelectedProfileId(newProfileId)
    }
  }

  const track = (section) => {
    axios.post('/api/track', {
      section,
      profile_id: selectedProfileId
    }).catch(() => {})
    setActiveSection(section)
  }

  if (loading) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',flexDirection:'column',gap:'20px'}}>
      <div className="spinner"/>
      <p style={{fontFamily:'var(--font-mono)',color:'var(--text3)',fontSize:'12px',letterSpacing:'0.1em'}}>LOADING PROFILE</p>
    </div>
  )

  if (!resume) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}>
      <p style={{color:'var(--text3)'}}>Could not connect to API. Is the backend running?</p>
    </div>
  )

  return (
    <div className="app">
      <Navigation
        activeSection={activeSection}
        onNav={track}
        selectedProfileId={selectedProfileId}
        onProfileChange={handleProfileChange}
        refreshTrigger={refreshTrigger}
      />
      <main>
        <section id="hero"><Hero profile={resume?.profile} stats={resume?.stats} onView={() => track('hero')} /></section>
        <section id="experience"><Experience data={resume?.experience} onView={() => track('experience')} /></section>
        <section id="skills"><Skills data={resume?.skills} certs={resume?.certifications} onView={() => track('skills')} /></section>
        <section id="education"><Education data={resume?.education} onView={() => track('education')} /></section>
        <section id="upload"><UploadResume onView={() => track('upload')} onUploadSuccess={handleUploadSuccess} /></section>
      </main>
    </div>
  )
}
