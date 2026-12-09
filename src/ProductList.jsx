import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from './CartSlice.jsx'
import { categories, formatPrice } from './catalog.js'

export default function ProductList() {
  const [categoryId, setCategoryId] = useState('all')
  const cartItems = useSelector(selectCartItems)
  const dispatch = useDispatch()
  const addedIds = new Set(cartItems.map((item) => item.id))
  const visibleCategories = categories.filter(({ id }) => categoryId === 'all' || id === categoryId)

  return (
    <div className="shell shop page">
      <header className="page-heading">
        <h1>Shop Plants</h1>
        <p>Explore 18 indoor plants, from easy-care favorites to statement foliage.</p>
      </header>
      <div className="filters" role="group" aria-label="Plant categories">
        {[{ id: 'all', name: 'All Plants' }, ...categories].map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={categoryId === id} onClick={() => setCategoryId(id)}>
            {name}
          </button>
        ))}
      </div>
      {visibleCategories.map(({ id, name, description, plants }) => (
        <section key={id} className="category" aria-labelledby={id}>
          <header className="category-heading">
            <h2 id={id}>{name}</h2>
            <p>{description}</p>
          </header>
          <div className="plant-grid">
            {plants.map((plant) => (
              <article className="plant-card" key={plant.id}>
                <img src={plant.image} alt={plant.name} width="360" height="360" loading="lazy" />
                <div className="plant-info">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="plant-actions">
                    <strong>{formatPrice(plant.priceCents)}</strong>
                    <button className="button" type="button" disabled={addedIds.has(plant.id)} onClick={() => dispatch(addItem(plant))}>
                      {addedIds.has(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
