import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/api'
import '../styles/auth.css'

export default function PartnerRegister(){
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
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
      const response = await api.post('/auth/food-partner/register', formData)
      alert(response.data.message)
      navigate('/food-partner/login')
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
            <h2>Create account — Food Partner</h2>
            <p>Register your restaurant to accept orders and manage your menu.</p>
          </div>
          {error && <div className="error-message">{error}</div>} 
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>Business Name</span>
              <input 
                type="text"
                name="name" 
                placeholder="Your business name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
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
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-group">
              <span>Phone</span>
              <input 
                type="tel"
                name="phone" 
                placeholder="Your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-group">
              <span>Address</span>
              <input 
                type="text"
                name="address" 
                placeholder="Street, city"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </label>
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create account'}
            </button>
          </form>
          <div className="auth-footer">
            <small className="small">Already registered? <a href="/food-partner/login">Sign in</a></small>
          </div>
        </div>
        <aside className="auth-side">
          <div className="side-content">
            <p className="small side-title">Partner benefits</p>
            <ul className="features-list">
              <li>Instant payouts</li>
              <li>Order analytics</li>
              <li>Menu management</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}