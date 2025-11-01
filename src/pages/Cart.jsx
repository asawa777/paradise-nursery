import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectItemsArray,
  selectTotalCount,
  selectTotalPrice,
  inc,
  dec,
  removeItem,
  clearCart
} from '../store/cartSlice'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const items = useSelector(selectItemsArray)
  const totalCount = useSelector(selectTotalCount)
  const totalPrice = useSelector(selectTotalPrice)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const checkout = () => {
    alert('Checkout: Coming Soon!')
  }

  return (
    <div className="container" style={{paddingTop: 16}}>
      <div className="toolbar">
        <h2>Shopping Cart</h2>
        <div className="row">
          <button className="btn" onClick={() => dispatch(clearCart())} disabled={!items.length}>Clear</button>
          <Link className="btn ghost" to="/products">Continue Shopping</Link>
        </div>
      </div>

      <div className="totals">
        <div><strong>Total items:</strong> {totalCount}</div>
        <div><strong>Total cost:</strong> ${totalPrice.toFixed(2)}</div>
      </div>

      <div style={{marginTop: 16}} className="cart-list">
        {items.length === 0 && <p className="muted">Your cart is empty.</p>}
        {items.map(it => (
          <div key={it.id} className="cart-item">
            <img src={it.image} alt={it.name} />
            <div>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <strong>{it.name}</strong>
                <button className="btn" onClick={() => dispatch(removeItem(it.id))}>Delete</button>
              </div>
              <div className="muted">${it.price.toFixed(2)} each</div>
              <div className="row" style={{marginTop:8, justifyContent:'space-between'}}>
                <div className="qty">
                  <button onClick={() => dispatch(dec(it.id))} aria-label="Decrease">-</button>
                  <span>{it.qty}</span>
                  <button onClick={() => dispatch(inc(it.id))} aria-label="Increase">+</button>
                </div>
                <div className="subtotal">Subtotal: ${(it.qty * it.price).toFixed(2)}</div>
              </div>
            </div>
            <div></div>
          </div>
        ))}
      </div>

      <div style={{marginTop: 20}} className="row">
        <button className="btn primary" onClick={checkout} disabled={!items.length}>Checkout</button>
        <button className="btn" onClick={() => navigate('/products')}>Continue Shopping</button>
      </div>
    </div>
  )
}
