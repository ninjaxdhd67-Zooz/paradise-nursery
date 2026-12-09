import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from './CartSlice.jsx'
import { formatPrice } from './formatPrice.js'
import { CartIcon, LeafIcon } from './Icons.jsx'

const photos = import.meta.glob('./assets/plants/*.webp', {
  eager: true,
  import: 'default',
})

const plantsArray = [
  {
    id: 'easy-care',
    name: 'Easy Care',
    description: 'Adaptable favorites for first-time plant parents.',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', priceCents: 1800, description: 'Tall, patterned leaves that need little watering.' },
      { id: 'zz-plant', name: 'ZZ Plant', priceCents: 2200, description: 'Glossy, upright stems that tolerate lower light.' },
      { id: 'golden-pothos', name: 'Golden Pothos', priceCents: 1600, description: 'A trailing vine with splashes of gold and green.' },
      { id: 'heartleaf-philodendron', name: 'Heartleaf Philodendron', priceCents: 1900, description: 'Soft, heart-shaped leaves on easygoing vines.' },
      { id: 'cast-iron-plant', name: 'Cast Iron Plant', priceCents: 2600, description: 'Broad, deep-green leaves that handle shade well.' },
      { id: 'chinese-evergreen', name: 'Chinese Evergreen', priceCents: 2400, description: 'Silvery patterned foliage with a tidy, full shape.' },
    ],
  },
  {
    id: 'statement-plants',
    name: 'Statement Plants',
    description: 'Bold leaves, striking silhouettes, and room-filling color.',
    plants: [
      { id: 'monstera', name: 'Monstera Deliciosa', priceCents: 3400, description: 'Large, naturally split leaves with a tropical look.' },
      { id: 'fiddle-leaf-fig', name: 'Fiddle Leaf Fig', priceCents: 4200, description: 'Broad, violin-shaped leaves on an upright stem.' },
      { id: 'rubber-plant', name: 'Burgundy Rubber Plant', priceCents: 3200, description: 'Thick, glossy leaves with deep burgundy tones.' },
      { id: 'bird-of-paradise', name: 'Bird of Paradise', priceCents: 4600, description: 'Tall stems and sweeping, paddle-shaped leaves.' },
      { id: 'swiss-cheese-vine', name: 'Swiss Cheese Vine', priceCents: 2700, description: 'A climbing vine with delicate, perforated leaves.' },
      { id: 'rattlesnake-calathea', name: 'Rattlesnake Calathea', priceCents: 2900, description: 'Wavy patterned leaves with rich purple undersides.' },
    ],
  },
  {
    id: 'succulents',
    name: 'Succulents',
    description: 'Small plants that thrive on sunny windowsills.',
    plants: [
      { id: 'aloe-vera', name: 'Aloe Vera', priceCents: 1400, description: 'Fleshy, upright leaves arranged in a rosette.' },
      { id: 'jade-plant', name: 'Jade Plant', priceCents: 1700, description: 'Rounded, glossy leaves on branching stems.' },
      { id: 'zebra-haworthia', name: 'Zebra Haworthia', priceCents: 1200, description: 'A compact rosette of ridged, striped leaves.' },
      { id: 'echeveria', name: 'Echeveria', priceCents: 1300, description: 'A low-growing rosette with dusty blue-green leaves.' },
      { id: 'burros-tail', name: 'Burro’s Tail', priceCents: 2000, description: 'Plump, overlapping leaves that cascade over the pot.' },
      { id: 'string-of-pearls', name: 'String of Pearls', priceCents: 2100, description: 'Slender trailing stems dotted with bead-like leaves.' },
    ],
  },
]

export function NavBar({ page }) {
  const cartItems = useSelector(selectCartItems)
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#/" aria-label="Paradise Nursery home">
          <span className="brand-icon"><LeafIcon /></span>
          Paradise Nursery
        </a>
        <nav className="navbar nav-links" aria-label="Main navigation">
          <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="#/plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
          <a className="cart-link" href="#/cart" aria-current={page === 'cart' ? 'page' : undefined}>
            <CartIcon />
            Cart
            <span className="cart-badge" aria-label={`${totalQuantity} items`}>{totalQuantity}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default function ProductList() {
  const [categoryId, setCategoryId] = useState('all')
  const cartItems = useSelector(selectCartItems)
  const dispatch = useDispatch()
  const addedIds = new Set(cartItems.map((item) => item.id))
  const visibleCategories = plantsArray.filter(({ id }) => categoryId === 'all' || id === categoryId)

  function handleAddToCart(plant) {
    const image = photos[`./assets/plants/${plant.id}.webp`]
    dispatch(addItem({ ...plant, image }))
  }

  return (
    <div className="shell shop page">
      <header className="page-heading">
        <h1>Shop Plants</h1>
        <p>Explore 18 indoor plants, from easy-care favorites to statement foliage.</p>
      </header>
      <div className="filters" role="group" aria-label="Plant categories">
        {[{ id: 'all', name: 'All Plants' }, ...plantsArray].map(({ id, name }) => (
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
                <img src={photos[`./assets/plants/${plant.id}.webp`]} alt={plant.name} width="360" height="360" loading="lazy" />
                <div className="plant-info">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="plant-actions">
                    <strong>{formatPrice(plant.priceCents)}</strong>
                    <button className="button" type="button" disabled={addedIds.has(plant.id)} onClick={() => handleAddToCart(plant)}>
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
