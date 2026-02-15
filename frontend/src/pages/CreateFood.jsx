import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/api'

export default function CreateFood() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    video: null
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    if (e.target.name === 'video') {
      setFormData({
        ...formData,
        video: e.target.files[0]
      })
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const data = new FormData()
    data.append('name', formData.name)
    data.append('description', formData.description)
    data.append('video', formData.video)

    try {
      const response = await api.post('/food', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      alert(response.data.message)
      navigate('/')
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create food item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card form-card">
        <h2>Create Food Item</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input className="input" type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea className="input" name="description" value={formData.description} onChange={handleChange} rows="4" />
          </div>

          <div className="form-group">
            <label>Video</label>
            <input className="input" type="file" name="video" accept="video/*" onChange={handleChange} required />
          </div>

          <div>
            <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Food Item'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}