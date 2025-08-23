import React, { createContext, useContext, useEffect, useState } from 'react'
import api from './api'

const AuthCtx = createContext(null)
export function AuthProvider({ children }){
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('eventify_user')
    return raw ? JSON.parse(raw) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('eventify_token'))

  useEffect(() => {
    if(user) localStorage.setItem('eventify_user', JSON.stringify(user))
    else localStorage.removeItem('eventify_user')
  }, [user])
  useEffect(() => {
    if(token) localStorage.setItem('eventify_token', token)
    else localStorage.removeItem('eventify_token')
  }, [token])

  const login = async (email, password) => {
    const { data } = await api.post('/login', { email, password })
    setUser(data.user); setToken(data.token)
  }
  const register = async (payload) => {
    const { data } = await api.post('/register', payload)
    setUser(data.user); setToken(data.token)
  }
  const logout = async () => {
    if(token){
      await api.post('/logout', {}, { headers: { Authorization: `Bearer ${token}` } })
    }
    setUser(null); setToken(null)
  }

  const value = { user, token, login, register, logout, setUser }
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
export const useAuth = () => useContext(AuthCtx)
