import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './AvatarSelection.css'

const AvatarSelection = () => {
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [speechText, setSpeechText] = useState('Greetings, brave adventurer! Choose thy realm wisely...')
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const themes = {
    island: {
      name: 'Island Realm',
      description: 'Venture into tropical paradise filled with ancient mysteries!',
      nextPage: '/island'
    },
    space: {
      name: 'Space Realm',
      description: 'Explore the cosmic frontier and battle alien forces!',
      nextPage: '/space'
    },
    tokyo: {
      name: 'Tokyo Nightlife Realm',
      description: 'Navigate neon-lit streets and uncover urban legends!',
      nextPage: '/tokyo'
    },
    barbie: {
      name: 'Barbie Dreamworld Realm',
      description: 'Enter a magical pink paradise of fashion and fun!',
      nextPage: '/barbie'
    }
  }

  useEffect(() => {
    playRetroSound(440, 0.2)
    setTimeout(() => playRetroSound(550, 0.2), 100)
    setTimeout(() => playRetroSound(660, 0.3), 200)
  }, [])

  const audioContext = new (window.AudioContext || window.webkitAudioContext)()

  const playRetroSound = (frequency, duration, type = 'square') => {
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = frequency
    oscillator.type = type
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duration)
  }

  const handleThemeHover = (theme) => {
    playRetroSound(330, 0.1)
    setSpeechText(themes[theme].description)
  }

  const handleThemeLeave = () => {
    setSpeechText('Greetings, brave adventurer! Choose thy realm wisely...')
  }

  const handleThemeClick = (theme) => {
    playRetroSound(440, 0.15)
    setTimeout(() => playRetroSound(550, 0.15), 100)
    setSelectedTheme(theme)
    setShowModal(true)
  }

  const handleConfirm = () => {
    if (!selectedTheme) return
    
    playRetroSound(660, 0.2)
    setTimeout(() => playRetroSound(880, 0.3), 150)
    
    setSpeechText(`Onwards to ${themes[selectedTheme].name}! ⚔️`)
    setShowModal(false)
    
    setTimeout(() => {
      navigate(themes[selectedTheme].nextPage)
    }, 1000)
  }

  const handleCancel = () => {
    playRetroSound(220, 0.2)
    setShowModal(false)
    setSelectedTheme(null)
    setSpeechText('Greetings, brave adventurer! Choose thy realm wisely...')
  }

  const handleLogout = () => {
    playRetroSound(330, 0.15)
    setTimeout(() => {
      logout()
      navigate('/login')
    }, 300)
  }

  return (
    <div className="avatar-page">
      <div className="crt-overlay"></div>
      
      <div className="game-container">
        <header className="game-header">
          <div className="header-content">
            <div className="user-info">
              <span className="username-display">{user || 'Guest'}</span>
            </div>
            <h1 className="pixel-title">KNIGHT'S QUEST</h1>
            <button className="logout-btn" onClick={handleLogout}>LOGOUT</button>
          </div>
          <div className="subtitle">~ Choose Your Mystical Realm ~</div>
        </header>

        <div className="knight-container">
          <div className="knight-sprite">
            <div className="knight-body">
              <div className="knight-helmet"></div>
              <div className="knight-armor"></div>
              <div className="knight-shield"></div>
              <div className="knight-sword"></div>
            </div>
          </div>
          <div className="speech-bubble">
            {speechText}
          </div>
        </div>

        <div className="theme-selection">
          <div 
            className="theme-card island-theme" 
            onMouseEnter={() => handleThemeHover('island')}
            onMouseLeave={handleThemeLeave}
            onClick={() => handleThemeClick('island')}
          >
            <div className="theme-icon">🏝️</div>
            <h2 className="theme-title">ISLAND</h2>
            <p className="theme-desc">Tropical Paradise</p>
            <div className="pixel-border"></div>
          </div>

          <div 
            className="theme-card space-theme"
            onMouseEnter={() => handleThemeHover('space')}
            onMouseLeave={handleThemeLeave}
            onClick={() => handleThemeClick('space')}
          >
            <div className="theme-icon">🚀</div>
            <h2 className="theme-title">SPACE</h2>
            <p className="theme-desc">Cosmic Adventure</p>
            <div className="pixel-border"></div>
          </div>

          <div 
            className="theme-card tokyo-theme"
            onMouseEnter={() => handleThemeHover('tokyo')}
            onMouseLeave={handleThemeLeave}
            onClick={() => handleThemeClick('tokyo')}
          >
            <div className="theme-icon">🌃</div>
            <h2 className="theme-title">TOKYO NIGHTLIFE</h2>
            <p className="theme-desc">Neon Dreams</p>
            <div className="pixel-border"></div>
          </div>

          <div 
            className="theme-card barbie-theme"
            onMouseEnter={() => handleThemeHover('barbie')}
            onMouseLeave={handleThemeLeave}
            onClick={() => handleThemeClick('barbie')}
          >
            <div className="theme-icon">💖</div>
            <h2 className="theme-title">BARBIE DREAMWORLD</h2>
            <p className="theme-desc">Pink Fantasy</p>
            <div className="pixel-border"></div>
          </div>
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-label">HP:</span>
            <div className="stat-bar">
              <div className="stat-fill hp-fill"></div>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-label">MP:</span>
            <div className="stat-bar">
              <div className="stat-fill mp-fill"></div>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-label">GOLD:</span>
            <span className="stat-value">999</span>
          </div>
        </div>

        <footer className="game-footer">
          <div className="controls-hint">
            [CLICK] to select realm • [ESC] to exit
          </div>
        </footer>
      </div>

      {showModal && (
        <div className="modal active">
          <div className="modal-content">
            <h2 className="modal-title">CONFIRM SELECTION</h2>
            <p className="modal-text">
              Enter the {selectedTheme && themes[selectedTheme].name}?
            </p>
            <div className="modal-buttons">
              <button className="pixel-button confirm-btn" onClick={handleConfirm}>YES</button>
              <button className="pixel-button cancel-btn" onClick={handleCancel}>NO</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AvatarSelection
