import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../config/api'

export default function Home() {
  const [foodItems, setFoodItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFoodItems()
  }, [])

  const fetchFoodItems = async () => {
    try {
      const response = await api.get('/food')
      setFoodItems(response.data.data)
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{
        backgroundColor: '#333',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold'}}>
          Food App
        </Link>
        <div style={{display: 'flex', gap: '1rem'}}>
          <Link to="/user/register" style={{color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', backgroundColor: '#007bff', borderRadius: '4px'}}>
            User Register
          </Link>
          <Link to="/user/login" style={{color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', backgroundColor: '#28a745', borderRadius: '4px'}}>
            User Login
          </Link>
          <Link to="/food-partner/register" style={{color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', backgroundColor: '#ffc107', borderRadius: '4px', color: '#333'}}>
            Partner Register
          </Link>
          <Link to="/food-partner/login" style={{color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', backgroundColor: '#17a2b8', borderRadius: '4px'}}>
            Partner Login
          </Link>
        </div>
      </nav>

      {/* Food Items */}
      <div className="container">
        <h1>Food Items</h1>

        {foodItems.length === 0 ? (
          <p className="loading">No food items available</p>
        ) : (
          <div className="food-grid">
            {foodItems.map(food => (
              <div key={food.id} className="food-card">
                <video className="food-video" controls>
                  <source src={food.videoUrl} type="video/mp4" />
                </video>
                <div>
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                  <p className="meta">By: {food.foodPartner}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}