import './ProductCard.css'

// Formats a number as Philippine pesos with exactly two decimal places.
function formatPeso(amount) {
  return `₱${Number(amount).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function ProductCard({
  title,
  price,
  category = 'General',
  inStock,
  onAddToCart = () => {},
  children,
}) {
  return (
    <article className={`product-card${inStock ? '' : ' product-card--out'}`}>
      <div className="product-card__top">
        <p className="product-card__category">{category}</p>
        {children ? <div className="product-card__badge">{children}</div> : null}
      </div>

      <h2 className="product-card__title">{title}</h2>
      <p className="product-card__price">{formatPeso(price)}</p>

      <div className="product-card__footer">
        <span
          className={`stock-pill ${inStock ? 'stock-pill--in' : 'stock-pill--out'}`}
        >
          <span className="stock-pill__dot" aria-hidden="true" />
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>

        <button
          type="button"
          className="product-card__button"
          onClick={() => onAddToCart(title)}
          disabled={!inStock}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
