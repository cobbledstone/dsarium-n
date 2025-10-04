import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './components/Login'
import AvatarSelection from './components/AvatarSelection'
import IslandMap from './components/IslandMap'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/avatar"
            element={
              <ProtectedRoute>
                <AvatarSelection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/island"
            element={
              <ProtectedRoute>
                <IslandMap />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
