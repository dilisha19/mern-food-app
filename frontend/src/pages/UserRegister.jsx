import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/api'
import '../styles/auth.css'

export default function UserRegister(){
  const [formData, setFormData] = useState({
    fullName: '',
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
      const response = await api.post('/auth/user/register', formData)
      alert(response.data.message)
      navigate('/user/login')
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed')
      console.error('Registration error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-content">
          <div className="auth-header">
            <h2>Create account — User</h2>
            <p>Sign up to order meals, save addresses and track deliveries.</p>
          </div>
          {error && <div className="error-message">{error}</div>} 
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>Full name</span>
              <input 
                type="text" 
                name="fullName"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </label>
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
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create account'}
            </button>
          </form>
          <div className="auth-footer">
            <small className="small">Already have an account? <a href="/user/login">Login</a></small>
          </div>
        </div>
      </div>
    </div>
  )
}