import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('dsarium_user')
    const storedAuth = localStorage.getItem('dsarium_authenticated')
    
    if (storedAuth === 'true' && storedUser) {
      setUser(storedUser)
      setIsAuthenticated(true)
    }
  }, [])

  const login = (username) => {
    localStorage.setItem('dsarium_user', username)
    localStorage.setItem('dsarium_authenticated', 'true')
    setUser(username)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('dsarium_user')
    localStorage.removeItem('dsarium_authenticated')
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
