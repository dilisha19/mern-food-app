import React, { useState, useEffect, useRef } from 'react'
import api from '../config/api'
import Navbar from '../components/Navbar'

function FoodCard({ food }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)

  // autoplay only when the card is on screen
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.6 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    v.paused ? v.play() : v.pause()
  }

  return (
    <div className="food-card">
      <div className="video-wrap">
        <video
          ref={videoRef}
          className="food-video"
          src={food.videoUrl}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
        />
        <button className="mute-badge" onClick={() => setMuted(!muted)}>
          {muted ? '🔇 Tap for sound' : '🔊 On'}
        </button>
      </div>
      <div className="food-info">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        {food.foodPartner && <div className="meta">By {food.foodPartner}</div>}
      </div>
    </div>
  )
}

export default function Home() {
  const [foodItems, setFoodItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  const fetchFoodItems = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/food')
      setFoodItems(response.data.data || [])
    } catch (err) {
      console.error('Error:', err)
      setError("Couldn't load food items. Check that the backend is running.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFoodItems()
  }, [])

  const filtered = foodItems.filter((f) =>
    `${f.name} ${f.description}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="hero">
          <h1>What are you craving?</h1>
          <p>Watch dishes in action, then pick your favourite.</p>
        </div>

        <input
          className="search"
          placeholder="Search dishes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {error && (
          <div className="error-message">
            {error}{' '}
            <button className="btn" onClick={fetchFoodItems}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="food-grid">
            {[1, 2, 3, 4].map((n) => <div key={n} className="skeleton" />)}
          </div>
        ) : filtered.length === 0 ? (
          <p className="empty">{query ? 'No dishes match your search 😕' : 'No food items yet'}</p>
        ) : (
          <div className="food-grid">
            {filtered.map((food) => (
              <FoodCard key={food.id || food._id} food={food} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}