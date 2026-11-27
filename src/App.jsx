import { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'
import SearchBar from './components/SearchBar'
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
  // Cart state from Laboratory Exercise 3.
  const [cartCount, setCartCount] = useState(0)
  const [lastAdded, setLastAdded] = useState('')

  // Search, category, and sort state for Laboratory Exercise 4.
  const [searchText, setSearchText] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  // Wait for a 300ms pause in typing before using the keyword for filtering.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchText])

  // Callback prop: the child calls this with the product title.
  function handleAddToCart(title) {
    setCartCount((count) => count + 1)
    setLastAdded(title)
  }

  function handleClearFilters() {
    setSearchText('')
    setDebouncedSearch('')
    setCategory('All')
    setSortOrder('default')
  }

  const normalizedSearch = debouncedSearch.trim().toLowerCase()

  // Keep products whose title matches the keyword and whose category matches.
  const filtered = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(normalizedSearch)
    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  // Sort a shallow copy so the imported products array is never mutated.
  const filteredProducts = [...filtered].sort((a, b) => {
    if (sortOrder === 'asc') return a.price - b.price
    if (sortOrder === 'desc') return b.price - a.price
    return 0
  })

  // Keep the browser tab title in sync with the number of matching products.
  useEffect(() => {
    document.title = `CvSU Mini Store (${filteredProducts.length} results)`
  }, [filteredProducts.length])

  return (
    <div className="app">
      <header className="store-header">
        <div className="store-header__inner">
          <div>
            <p className="store-header__eyebrow">
              DCIT26 · Laboratory Exercise 4
            </p>
            <h1>CvSU Mini Store</h1>
            <p className="store-header__subtitle">
              Live search, filtering, and sorting built on reusable React
              components.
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

        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
          category={category}
          onCategoryChange={setCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          onClearFilters={handleClearFilters}
        />

        <section aria-labelledby="products-heading">
          <div className="section-heading">
            <h2 id="products-heading">Products</h2>
            <span className="product-count" aria-live="polite">
              Showing {filteredProducts.length} of {products.length} products
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <p className="empty-state__text">
                No products found. Try a different keyword or category.
              </p>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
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
          )}
        </section>
      </main>

      <footer className="store-footer">
        <p>Laboratory Exercise 4 · React useState and useEffect</p>
      </footer>
    </div>
  )
}

export default App
