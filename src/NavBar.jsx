import { useSelector } from 'react-redux'
import { selectCartCount } from './CartSlice.jsx'

export function LeafIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M8 22C3 14 10 6 24 5c0 11-5 19-13 18M7 27c3-6 7-11 12-15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 4h2l2.2 10.5h11.3l2-7.5H6M9 20h.01M17 20h.01" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function NavBar({ page }) {
  const count = useSelector(selectCartCount)

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#/" aria-label="Paradise Nursery home">
          <span className="brand-icon"><LeafIcon /></span>
          Paradise Nursery
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="#/plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
          <a className="cart-link" href="#/cart" aria-current={page === 'cart' ? 'page' : undefined}>
            <CartIcon />
            Cart
            <span className="cart-badge" aria-label={`${count} items`}>{count}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
