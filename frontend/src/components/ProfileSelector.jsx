import { useState, useEffect } from 'react'
import axios from 'axios'
import './ProfileSelector.css'

export default function ProfileSelector({ selectedProfileId, onProfileChange, refreshTrigger }) {
  const [profiles, setProfiles] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfiles()
  }, [refreshTrigger])

  const loadProfiles = async () => {
    try {
      const res = await axios.get('/api/profiles')
      setProfiles(res.data.profiles)
      setLoading(false)
    } catch (error) {
      console.error('Failed to load profiles:', error)
      setLoading(false)
    }
  }

  const handleSelect = (profileId) => {
    onProfileChange(profileId)
    setIsOpen(false)
  }

  const selectedProfile = profiles.find(p => p.id === selectedProfileId)

  if (loading) {
    return (
      <div className="profile-selector profile-selector--loading">
        <div className="profile-selector__spinner" />
      </div>
    )
  }

  return (
    <div className="profile-selector">
      <button
        className="profile-selector__trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="profile-selector__current">
          <span className="profile-selector__icon">👤</span>
          <div className="profile-selector__info">
            <span className="profile-selector__name">
              {selectedProfile?.name || 'Select Profile'}
            </span>
            {selectedProfile?.email && (
              <span className="profile-selector__email">{selectedProfile.email}</span>
            )}
          </div>
        </div>
        <span className={`profile-selector__arrow ${isOpen ? 'profile-selector__arrow--open' : ''}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <>
          <div className="profile-selector__backdrop" onClick={() => setIsOpen(false)} />
          <div className="profile-selector__dropdown">
            <div className="profile-selector__header">
              <span>Select Profile</span>
              <span className="profile-selector__count">{profiles.length}</span>
            </div>
            <div className="profile-selector__list">
              {profiles.map(profile => (
                <button
                  key={profile.id}
                  className={`profile-selector__item ${profile.id === selectedProfileId ? 'profile-selector__item--active' : ''}`}
                  onClick={() => handleSelect(profile.id)}
                >
                  <div className="profile-selector__item-icon">
                    {profile.is_default ? '⭐' : '👤'}
                  </div>
                  <div className="profile-selector__item-info">
                    <span className="profile-selector__item-name">{profile.name}</span>
                    {profile.email && (
                      <span className="profile-selector__item-email">{profile.email}</span>
                    )}
                  </div>
                  {profile.id === selectedProfileId && (
                    <span className="profile-selector__check">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Made with Bob
