import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { showSuccessToast, ToastMessages } from '../utils/toast.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  const isAuthenticated = Boolean(token)

  const api = useMemo(() => {
    const instance = axios.create({ baseURL: '/api' })
    instance.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    })
    return instance
  }, [token])

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  async function signup(payload) {
    const res = await axios.post('/api/auth/signup', payload)
    setToken(res.data.token)
    setUser(res.data.user)
    showSuccessToast(ToastMessages.SIGNUP_SUCCESS)
    return res.data
  }

  async function login(payload) {
    const res = await axios.post('/api/auth/login', payload)
    setToken(res.data.token)
    setUser(res.data.user)
    // Don't show success toast here as it's handled in the Login component
    return res.data
  }

  function logout() {
    setToken('')
    setUser(null)
    showSuccessToast(ToastMessages.LOGOUT_SUCCESS)
  }

  const value = { user, token, isAuthenticated, api, signup, login, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}


