import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

// Axios API setup
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to attach token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('eventify_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, error => Promise.reject(error))

// Auth Context
const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('eventify_user')
    return raw ? JSON.parse(raw) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('eventify_token'))

  // Sync localStorage
  useEffect(() => {
    if (user) localStorage.setItem('eventify_user', JSON.stringify(user))
    else localStorage.removeItem('eventify_user')
  }, [user])

  useEffect(() => {
    if (token) localStorage.setItem('eventify_token', token)
    else localStorage.removeItem('eventify_token')
  }, [token])

  // Register
  const register = async (payload) => {
    try {
      const res = await api.post('/register', payload)
      setUser(res.data.user)
      setToken(res.data.token || null)
      return res.data
    } catch (err) {
      console.error('Register error:', err.response?.data)
      throw err
    }
  }

  // Login
  const login = async (payload) => {
    try {
      const res = await api.post('/login', payload)
      setUser(res.data.user)
      setToken(res.data.token || null)
      return res.data
    } catch (err) {
      console.error('Login error:', err.response?.data)
      throw err
    }
  }

  // Logout
  const logout = async () => {
    try {
      if (token) {
        await api.post('/logout', {}, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
    } catch (err) {
      console.error('Logout error:', err.response?.data)
    }
    setUser(null)
    setToken(null)
  }

  return (
    <AuthCtx.Provider value={{ user, token, login, register, logout, setUser }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)
export default api
