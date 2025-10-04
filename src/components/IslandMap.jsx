import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './IslandMap.css'

const IslandMap = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleBack = () => {
    navigate('/avatar')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="island-map-page">
      <div className="island-header">
        <button className="back-btn" onClick={handleBack}>← BACK</button>
        <h1 className="island-title">ISLAND REALM</h1>
        <div className="island-user">
          <span>{user}</span>
          <button className="logout-btn-small" onClick={handleLogout}>LOGOUT</button>
        </div>
      </div>
      
      <div className="island-content">
        <div className="coming-soon">
          <h2>🏝️ Island Adventure Coming Soon! 🏝️</h2>
          <p>Explore tropical mysteries and ancient ruins...</p>
          <div className="pixel-animation">
            <div className="pixel-palm">🌴</div>
            <div className="pixel-palm">🌴</div>
            <div className="pixel-palm">🌴</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IslandMap
