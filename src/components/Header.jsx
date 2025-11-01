import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTotalCount } from '../store/cartSlice'

export default function Header() {
  const total = useSelector(selectTotalCount)
  const { pathname } = useLocation()

  const links = []
  if (pathname !== '/products') links.push({ to: '/products', label: 'Products' })
  if (pathname !== '/cart') links.push({ to: '/cart', label: 'Cart' })
  if (pathname !== '/') links.push({ to: '/', label: 'Home' })

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/products" className="brand">🌿 Paradise Nursery</Link>
        <nav className="nav">
          {links.map(l => <Link className="btn ghost" key={l.to} to={l.to}>{l.label}</Link>)}
          <Link to="/cart" className="cart-pill" aria-label="Cart">
            🛒 <span>{total}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
