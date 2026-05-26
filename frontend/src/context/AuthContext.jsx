import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('photocollab_token'))
  const [loading, setLoading] = useState(true)

  async function fetchCurrentUser() {
    if (!localStorage.getItem('photocollab_token')) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const response = await api.get('/auth/me')
      setUser(response.data.user)
    } catch (error) {
      localStorage.removeItem('photocollab_token')
      setToken(null)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  async function login(formData) {
    const response = await api.post('/auth/login', formData)
    localStorage.setItem('photocollab_token', response.data.token)
    setToken(response.data.token)
    setUser(response.data.user)
  }

  async function register(formData) {
    const response = await api.post('/auth/register', formData)
    localStorage.setItem('photocollab_token', response.data.token)
    setToken(response.data.token)
    setUser(response.data.user)
  }

  function logout() {
    localStorage.removeItem('photocollab_token')
    setToken(null)
    setUser(null)
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, fetchCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
