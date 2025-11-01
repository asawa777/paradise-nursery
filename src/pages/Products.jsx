import React, { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PLANTS from '../data/plants'
import { addItem, selectItems } from '../store/cartSlice'

export default function Products() {
  const dispatch = useDispatch()
  const items = useSelector(selectItems)
  const inCart = useMemo(() => new Set(Object.keys(items)), [items])

  const categories = [...new Set(PLANTS.map(p => p.category))]

  return (
    <div className="container" style={{paddingTop: 16}}>
      <h2>Browse Plants</h2>
      <p className="muted">Add your favorites — the cart updates instantly.</p>

      {categories.map(cat => (
        <section key={cat} style={{marginTop: 16}}>
          <h3><span className="category">{cat}</span></h3>
          <div className="grid">
            {PLANTS.filter(p => p.category === cat).map(p => (
              <article className="card" key={p.id}>
                <img src={p.image} alt={p.name} loading="lazy" />
                <div className="card-body">
                  <strong>{p.name}</strong>
                  <div className="price">${p.price.toFixed(2)}</div>
                  <button
                    className="btn primary"
                    onClick={() => dispatch(addItem(p))}
                    disabled={inCart.has(String(p.id))}
                  >
                    {inCart.has(String(p.id)) ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
