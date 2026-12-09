import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  decreaseQuantity,
  increaseQuantity,
  removeItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from './CartSlice.jsx'
import { formatPrice } from './catalog.js'
import { CartIcon } from './NavBar.jsx'

export default function CartItem() {
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const items = useSelector(selectCartItems)
  const count = useSelector(selectCartCount)
  const total = useSelector(selectCartTotal)
  const dispatch = useDispatch()

  return (
    <div className="shell page cart-page">
      <header className="page-heading">
        <h1>Shopping Cart</h1>
        <p>{count} {count === 1 ? 'plant' : 'plants'} in your cart</p>
      </header>
      <div className="cart-layout">
        {items.length > 0 ? (
          <ul className="cart-items">
            {items.map((item) => (
              <li className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} width="112" height="112" />
                <div className="cart-plant">
                  <h2>{item.name}</h2>
                  <p>{formatPrice(item.priceCents)} each</p>
                  <button className="delete-button" type="button" aria-label={`Delete ${item.name}`} onClick={() => dispatch(removeItem(item.id))}>
                    Delete
                  </button>
                </div>
                <div className="cart-controls">
                  <div className="quantity" role="group" aria-label={`${item.name} quantity`}>
                    <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                    <output aria-label="Quantity">{item.quantity}</output>
                    <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                  </div>
                  <strong className="line-total" aria-label={`Item total ${formatPrice(item.priceCents * item.quantity)}`}>
                    {formatPrice(item.priceCents * item.quantity)}
                  </strong>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-cart">
            <CartIcon />
            <h2>Your cart is empty</h2>
            <p>Browse the collection to find a plant for your space.</p>
          </div>
        )}
        <aside className="order-summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Order Summary</h2>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <button className="button" type="button" disabled={!items.length} onClick={() => setCheckoutMessage('Coming Soon — online checkout is in development.')}>
            Checkout
          </button>
          {items.length > 0 && <p className="checkout-status" role="status">{checkoutMessage}</p>}
          <a className="continue-link" href="#/plants">← Continue Shopping</a>
        </aside>
      </div>
    </div>
  )
}
