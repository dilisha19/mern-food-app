import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../config/api'

export default function CreateFood() {
  const [formData, setFormData] = useState({ name: '', description: '', video: null })
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview)
  }, [preview])

  const handleChange = (e) => {
    if (e.target.name === 'video') {
      const file = e.target.files[0]
      setFormData({ ...formData, video: file })
      setPreview(file ? URL.createObjectURL(file) : '')
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const data = new FormData()
    data.append('name', formData.name)
    data.append('description', formData.description)
    data.append('video', formData.video)

    try {
      const response = await api.post('/food', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setSuccess(response.data.message || 'Food item created!')
      setTimeout(() => navigate('/'), 1200)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create food item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card form-card">
        <h2>Add a new dish</h2>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Dish name</label>
            <input className="input" type="text" name="name" placeholder="e.g. Paneer Tikka Roll" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea className="input" name="description" rows="4" placeholder="Tell customers what makes it special" value={formData.description} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Video</label>
            <input className="input" type="file" name="video" accept="video/*" onChange={handleChange} required />
          </div>

          {preview && <video className="preview" src={preview} controls muted />}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? 'Uploading...' : 'Publish dish'}
          </button>
          <Link to="/" className="btn" style={{ textAlign: 'center' }}>Cancel</Link>
        </form>
      </div>
    </div>
  )
}