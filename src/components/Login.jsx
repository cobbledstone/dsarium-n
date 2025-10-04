import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

const Login = () => {
  const [isSignup, setIsSignup] = useState(true)
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  })
  const [toast, setToast] = useState({ show: false, message: '', type: 'ok' })
  
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/avatar')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    const yearEl = document.getElementById('year')
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear()
    }
  }, [])

  const showToast = (message, type = 'ok') => {
    setToast({ show: true, message, type })
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'ok' })
    }, 2200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (isSignup) {
      // Signup validation
      if (formData.password !== formData.confirmPassword) {
        showToast('Runes mismatch: passwords differ', 'err')
        return
      }
      if (formData.username.length < 3 || formData.password.length < 6) {
        showToast('Forge stronger credentials', 'err')
        return
      }
      
      showToast('Guild created! Entering realm...')
      setTimeout(() => {
        login(formData.username)
        navigate('/avatar')
      }, 1000)
    } else {
      // Login validation
      if (!formData.username || !formData.password) {
        showToast('Missing sigils: fill all fields', 'err')
        return
      }
      
      showToast('Portal opening...')
      setTimeout(() => {
        login(formData.username)
        navigate('/avatar')
      }, 1000)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const switchForm = () => {
    setIsSignup(!isSignup)
    setFormData({ username: '', password: '', confirmPassword: '' })
  }

  return (
    <div className="login-page">
      <div className="bg"></div>
      <div className="bg-overlay"></div>

      <main className="auth-shell">
        <div className="logo">
          <span className="sparkle">✦</span>
          <h1>DSArium</h1>
          <p className="tag">Forge your data structures.</p>
          <span className="sparkle">✦</span>
        </div>

        <section className="card" aria-live="polite">
          {isSignup ? (
            <form className="form active" onSubmit={handleSubmit} autoComplete="off">
              <h2>Create username</h2>
              <label className="field">
                <span>Username</span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="e.g. PixelKnight"
                  required
                  minLength="3"
                />
              </label>
              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  minLength="6"
                />
              </label>
              <label className="field">
                <span>Confirm Password</span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  minLength="6"
                />
              </label>
              <button type="submit" className="btn primary">Begin Quest</button>
              <p className="switch">
                Already sworn the oath?{' '}
                <button type="button" className="link" onClick={switchForm}>
                  Log in
                </button>
              </p>
              <p className="hint">By signing up, a new adventure begins in the Realm of Structures.</p>
            </form>
          ) : (
            <form className="form active" onSubmit={handleSubmit} autoComplete="off">
              <h2>Welcome back, adventurer</h2>
              <label className="field">
                <span>Username</span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Your guild name"
                  required
                />
              </label>
              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Secret rune"
                  required
                />
              </label>
              <button type="submit" className="btn primary">Enter Realm</button>
              <p className="switch">
                New to the realm?{' '}
                <button type="button" className="link" onClick={switchForm}>
                  Create account
                </button>
              </p>
              <p className="hint">Forgot password? Seek the Oracle (feature placeholder).</p>
            </form>
          )}
        </section>

        <footer className="footer">
          © <span id="year"></span> DSArium • A gamified journey through Data Structures
        </footer>
      </main>

      {toast.show && (
        <div className={`toast ${toast.type} ${toast.show ? 'in' : ''}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default Login
