import React, { createContext, useContext, useState } from 'react'

interface AuthContextType {
  isLoggedIn: boolean
  userType: 'user' | 'driver' | 'admin' | null
  login: (email: string, password: string, type: 'user' | 'driver' | 'admin') => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userType, setUserType] = useState<'user' | 'driver' | 'admin' | null>(null)

  const login = (email: string, password: string, type: 'user' | 'driver' | 'admin') => {
    // Demo credentials
    const demoCredentials = {
      user: { email: 'user@example.com', password: 'password123' },
      driver: { email: 'driver@example.com', password: 'password123' },
      admin: { email: 'admin@example.com', password: 'password123' },
    }

    const creds = demoCredentials[type]
    if (email === creds.email && password === creds.password) {
      setIsLoggedIn(true)
      setUserType(type)
      localStorage.setItem('userType', type)
      return true
    }
    return false
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserType(null)
    localStorage.removeItem('userType')
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, userType, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
