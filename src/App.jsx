import { useState } from 'react'
import ProductCard from './components/ProductCard'
import products from './data/products'
import './App.css'

// The children prop lets App place a custom badge inside selected cards.
const badgesById = {
  2: <span className="badge badge--new">New</span>,
  5: <span className="badge badge--sale">Sale</span>,
}

function CartIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function App() {
  // Cart state lives in the parent only.
  const [cartCount, setCartCount] = useState(0)
  const [lastAdded, setLastAdded] = useState('')

  // Callback prop: the child calls this with the product title.
  function handleAddToCart(title) {
    setCartCount((count) => count + 1)
    setLastAdded(title)
  }

  return (
    <div className="app">
      <header className="store-header">
        <div className="store-header__inner">
          <div>
            <p className="store-header__eyebrow">
              DCIT26 · Laboratory Exercise 3
            </p>
            <h1>CvSU Mini Store</h1>
            <p className="store-header__subtitle">
              A small catalog built with reusable React components and props.
            </p>
          </div>

          <div className="header-cart">
            <CartIcon size={18} />
            <span className="header-cart__count">{cartCount}</span>
            <span className="header-cart__label">
              {cartCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>
      </header>

      <main className="store-main">
        <div
          className={`cart-bar${cartCount > 0 ? ' cart-bar--active' : ''}`}
          role="status"
        >
          <CartIcon size={18} />
          <p className="cart-bar__text">
            {cartCount === 0
              ? 'Your cart is empty.'
              : `Items added to cart: ${cartCount} (Last added: ${lastAdded})`}
          </p>
        </div>

        <section aria-labelledby="products-heading">
          <div className="section-heading">
            <h2 id="products-heading">Products</h2>
            <span className="product-count">{products.length} items</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                category={product.category}
                inStock={product.inStock}
                onAddToCart={handleAddToCart}
              >
                {badgesById[product.id]}
              </ProductCard>
            ))}
          </div>
        </section>
      </main>

      <footer className="store-footer">
        <p>Laboratory Exercise 3 · React Props and Component Communication</p>
      </footer>
    </div>
  )
}

export default App
