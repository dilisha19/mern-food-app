import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">🍔 Food App</Link>
        <div className="nav-actions">
          <Link to="/user/login" className="btn">Log in</Link>
          <Link to="/user/register" className="btn primary">Sign up</Link>
          <Link to="/food-partner/login" className="btn">Partner</Link>
        </div>
      </div>
    </nav>
  )
}