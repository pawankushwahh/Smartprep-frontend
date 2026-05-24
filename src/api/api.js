import axios from 'axios'

const API = axios.create({
  // baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
    baseURL: import.meta.env.VITE_API_URL || 'https://smartprep-backend-dcwa.onrender.com',

  withCredentials: true,
  timeout: 30000,
})

// Attach token to every request
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global error handling
API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ────────────────────────────────────────────────
export const login = (email, password) =>
  API.post('/auth/login', { email, password })

export const signup = (data) =>
  API.post('/auth/signup', data)

// ── AI Features ─────────────────────────────────────────
export const getRecommendations = (examType, subjects) =>
  API.post('/ai/recommend', { examType, subjects })

export const generateNotes = (topic) =>
  API.post('/ai/notes', { topic })

// ── Resources ───────────────────────────────────────────
export const getResources = (topic) =>
  API.get(`/resources/${encodeURIComponent(topic)}`)

// ── User ────────────────────────────────────────────────
export const getUserProgress = () =>
  API.get('/user/progress')

export default API
