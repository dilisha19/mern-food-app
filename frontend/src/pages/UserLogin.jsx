import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/api'
import '../styles/auth.css'

export default function UserLogin(){
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    console.log('Form submitted with data:', formData)
    
    try {
      const response = await api.post('/auth/user/login', formData)
      alert(response.data.message)
      navigate('/')
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed')
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-content">
          <div className="auth-header">
            <h2>Welcome back — User</h2>
            <p>Log in to continue ordering and managing your account.</p>
          </div>
          {error && <div className="error-message">{error}</div>} 
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>Email</span>
              <input 
                type="email"
                name="email" 
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-group">
              <span>Password</span>
              <input 
                type="password"
                name="password" 
                placeholder="Your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>
          <div className="auth-footer">
            <small className="small">Don't have an account? <a href="/user/register">Register</a></small>
          </div>
        </div>
      </div>
    </div>
  )
}