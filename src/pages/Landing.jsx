import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="landing">
      <div className="panel">
        <h1>Paradise Nursery</h1>
        <p className="muted">
          Welcome to Paradise Nursery — a cozy corner for houseplant lovers. From hardy
          succulents to lush tropicals, we curate beautiful, easy-care plants for every home.
          Start your indoor jungle today.
        </p>
        <Link to="/products" className="btn primary" style={{marginTop: 12}}>Get Started</Link>
      </div>
    </div>
  )
}
