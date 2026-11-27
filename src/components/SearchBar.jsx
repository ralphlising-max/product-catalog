import './SearchBar.css'

const categories = [
  'All',
  'Electronics',
  'Books',
  'School Supplies',
  'Accessories',
]

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'asc', label: 'Price: Low to High' },
  { value: 'desc', label: 'Price: High to Low' },
]

function SearchBar({
  searchText,
  onSearchChange,
  category,
  onCategoryChange,
  sortOrder,
  onSortChange,
  onClearFilters,
}) {
  return (
    <section className="search-bar" aria-label="Search and filter products">
      <div className="search-bar__field search-bar__field--search">
        <label htmlFor="search-text">Search</label>
        <div className="search-bar__input-wrap">
          <svg
            className="search-bar__icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            id="search-text"
            type="search"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products..."
            autoComplete="off"
          />
        </div>
      </div>

      <div className="search-bar__field">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="search-bar__field">
        <label htmlFor="sort-order">Sort by price</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="search-bar__clear"
        onClick={onClearFilters}
      >
        Clear Filters
      </button>
    </section>
  )
}

export default SearchBar
