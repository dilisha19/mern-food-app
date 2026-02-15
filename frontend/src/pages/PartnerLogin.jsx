import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/api'
import '../styles/auth.css'

export default function PartnerLogin(){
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
      const response = await api.post('/auth/food-partner/login', formData)
      alert(response.data.message)
      navigate('/partner/create-food')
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
            <h2>Welcome back — Food Partner</h2>
            <p>Sign in to manage orders and your menu.</p>
          </div>
          {error && <div className="error-message">{error}</div>} 
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>Business email</span>
              <input 
                type="email"
                name="email" 
                placeholder="business@example.com"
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
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <div className="auth-footer">
            <small className="small">Need an account? <a href="/food-partner/register">Register</a></small>
          </div>
        </div>
        <aside className="auth-side">
          <div className="side-content">
           
            
          </div>
        </aside>
      </div>
    </div>
  )
}