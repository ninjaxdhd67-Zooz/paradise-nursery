import { useEffect, useState } from 'react'
import AboutUs from './AboutUs.jsx'
import CartItem from './CartItem.jsx'
import { LeafIcon } from './Icons.jsx'
import ProductList, { NavBar } from './ProductList.jsx'
import './App.css'

const pagesByHash = new Map([
  ['#/plants', 'plants'],
  ['#/cart', 'cart'],
])

function readPage() {
  return pagesByHash.get(window.location.hash) ?? 'home'
}

export default function App() {
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    function changePage() {
      setPage(readPage())
    }

    window.addEventListener('hashchange', changePage)
    return () => window.removeEventListener('hashchange', changePage)
  }, [])

  useEffect(() => {
    const titles = { home: 'Paradise Nursery', plants: 'Plant Shop · Paradise Nursery', cart: 'Shopping Cart · Paradise Nursery' }
    document.title = titles[page]
    window.scrollTo(0, 0)
  }, [page])

  return (
    <>
      <NavBar page={page} />
      <main id="main">
        {page === 'home' && (
          <>
            <section className="hero" aria-labelledby="home-title">
              <div className="shell hero-inner">
                <h1 id="home-title">Welcome to Paradise Nursery</h1>
                <p>Find indoor plants for bright windows, leafy corners, and everything in between.</p>
                <a className="button button-light" href="#/plants">
                  Get Started
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </section>
            <AboutUs />
          </>
        )}
        {page === 'plants' && <ProductList />}
        {page === 'cart' && <CartItem />}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#/"><span className="brand-icon"><LeafIcon /></span> Paradise Nursery</a>
          <a href="#/plants">Shop plants</a>
        </div>
      </footer>
    </>
  )
}
