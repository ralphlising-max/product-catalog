# CvSU Mini Store

A Mini Product Catalog built with **React + Vite** for **DCIT26: Application Development and Emerging Technologies**. Laboratory Exercise 3 covers props and component communication; Laboratory Exercise 4 adds live search, category filtering, price sorting, debouncing, and effects.

## Features

- 8 products in `src/data/products.js`, each with `id`, `title`, `price`, `category`, and `inStock`
- Reusable `ProductCard` component with destructured props
- Default category (`"General"`) when `category` is not passed
- Peso prices formatted with two decimals (for example, `₱1,299.00`)
- Conditional rendering for in-stock and out-of-stock products
- Faded card style and a disabled button when a product is out of stock
- `children` badges (`New` and `Sale`) passed into selected cards
- Cart message updated through the `onAddToCart` callback prop
- Controlled `SearchBar` with keyword, category, price sort, and Clear Filters
- 300ms debounced search with a `useEffect` cleanup function
- Derived `filteredProducts` list that never mutates the original data
- Result count, empty state, and a dynamic browser tab title
- Responsive filter bar and product grid

## Project structure

```
product-catalog/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── SearchBar.jsx
│   │   └── SearchBar.css
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

## How the data flows

1. `App` is the parent. It owns the cart state (`cartCount` and `lastAdded`) with `useState`.
2. `App` renders one `ProductCard` per product with `.map()` and passes `key={product.id}` plus the product props.
3. `App` passes its `handleAddToCart` function down as the `onAddToCart` prop.
4. When a card's button is clicked, `ProductCard` calls `onAddToCart(title)`.
5. The function runs in `App`, updates state, and `App` re-renders with the new cart message.

Props flow **down**; the callback lets a child send information **up** by calling a parent function.

## Lab 3 requirements checklist

| Requirement | Where it is implemented |
| --- | --- |
| At least 8 products with the required fields | `src/data/products.js` |
| Destructured props and default category | `src/components/ProductCard.jsx` |
| Peso price with two decimals | `formatPeso()` in `ProductCard.jsx` |
| In-stock / out-of-stock label | `stock-pill` in `ProductCard.jsx` |
| Faded style and disabled button | `product-card--out` in `ProductCard.css`, `disabled={!inStock}` |
| `.map()` with unique keys | `App.jsx` |
| Callback prop and running cart message | `handleAddToCart` in `App.jsx` |
| `children` badges on at least two cards | `badgesById` in `App.jsx` |
| Responsive grid | `.product-grid` in `App.css` |

## Laboratory Exercise 4: Live Search and Filter

Lab 4 extends the catalog with a controlled search bar, category filter, price sorting, and two effects.

### How Lab 4 works

1. `SearchBar` is controlled: `searchText`, `category`, and `sortOrder` come from `App` state, and every change calls a handler prop.
2. `searchText` updates on every keystroke. A 300ms `useEffect` timer copies it into `debouncedSearch`; the cleanup cancels the previous timer so only the last pause in typing is applied.
3. `filteredProducts` is computed during render: filter by `debouncedSearch` (case-insensitive title match), then by category, then sort a copy with `[...filtered]`.
4. A second `useEffect` sets `document.title` to `CvSU Mini Store (N results)` whenever the result count changes.
5. Clear Filters resets the keyword, category, and sort order. The Lab 3 cart state keeps working independently.

### Lab 4 requirements checklist

| Requirement | Where it is implemented |
| --- | --- |
| Controlled search input, category, and sort controls | `src/components/SearchBar.jsx` |
| Search, category, and sort state | `src/App.jsx` |
| 300ms debounce with cleanup | Debounce `useEffect` in `App.jsx` |
| Filtering and sorting without mutation | `filtered` and `[...filtered].sort()` in `App.jsx` |
| Result count | `.product-count` in `App.jsx` |
| Friendly empty state | `.empty-state` in `App.jsx` and `App.css` |
| Dynamic browser tab title | Second `useEffect` in `App.jsx` |
| Clear Filters resets all controls | `handleClearFilters` in `App.jsx` |
| Responsive filter bar | `SearchBar.css` media queries |

## Lab 3 guide questions

### 1. What is the difference between props and state?

Props are read-only values that a parent passes into a child component. They configure the child from the outside. State is data that a component owns and manages itself; when state changes, React re-renders the component. In this project, product details are props, while the cart count and the last added item are state in `App`.

### 2. Why can a child component not modify the props it receives?

Props belong to the parent, not to the child. React follows one-way data flow: data goes down from parent to child. If a child could change its props directly, different parts of the UI could disagree about the same data and changes would be hard to trace. A child that needs a change must ask the parent through a callback, and the parent updates its state.

### 3. How does the onAddToCart callback allow data to flow from child to parent even though props only flow downward?

A function is also a value, so `App` can pass `handleAddToCart` down as a prop. The function is defined in the parent, so when `ProductCard` calls `onAddToCart(title)`, the code that runs belongs to `App`. The title travels up as the function argument, and `App` stores it in state. The prop itself still flows downward; calling it sends data back up.

### 4. Why is the key prop required when rendering a list with .map()? What could happen if it is missing or duplicated?

`key` gives each list item a stable identity so React can tell which item was added, removed, or changed during reconciliation. Without keys, React falls back to the array index, which can reuse the wrong DOM nodes when the list changes, causing incorrect content, lost component state, or unnecessary re-renders. Duplicate keys confuse the same matching process and trigger a warning. This project uses the unique `product.id`.

### 5. What does the children prop allow you to do that a normal prop does not?

`children` lets you pass JSX between a component's opening and closing tags, so the component can wrap and render arbitrary content. A normal prop passes a specific named value; `children` makes a component composable. Here, `ProductCard` renders whatever badge `App` places inside it, without hard-coding "New" or "Sale" into the card.

## Lab 4 guide questions

### 1. Why do we use two separate states, searchText and debouncedSearch, instead of only one?

`searchText` is the controlled input's value and updates on every keystroke so typing feels instant. `debouncedSearch` is the value actually used for filtering and changes only after a 300ms pause. With only one state, the input would either lag behind the user or the list would re-filter on every keystroke.

### 2. What would happen if the debounce effect did not return a cleanup function?

Every keystroke would leave an old timer running. Several timers could fire, `setDebouncedSearch` could run multiple times with stale values, and filtering would happen after every pause instead of only the last one. The cleanup cancels the previous timer so only the newest search is applied.

### 3. What is the purpose of the dependency array? What happens if it is empty ([])? What happens if it is left out completely?

The dependency array tells React which values an effect depends on, and the effect re-runs when one of them changes. An empty array (`[]`) runs the effect once after the first render (and cleanup on unmount), so `debouncedSearch` would never update after typing. Leaving it out runs the effect after every render, so unrelated renders such as adding to cart would restart the timer and delay the search.

### 4. Why should we avoid sorting the original products array directly?

`sort()` mutates the array in place. Sorting `products` directly would change the imported source data for every component and destroy the original order. Copying with `[...filtered]` and sorting the copy keeps the data immutable and the result predictable.

### 5. Is the filtered product list better stored in its own state, or calculated from existing state during rendering? Explain your choice.

Calculated during rendering. The filtered list is derived from existing state, so storing it separately would duplicate the source of truth and could become out of sync when the search, category, sort, or products change. Deriving keeps the UI consistent with less code; `useMemo` can be added only if the calculation becomes expensive.

## Notes

- The Lab 3 cart state and the Lab 4 filter state both live in `App`; `SearchBar` is controlled and has no state of its own.
- To see the default category in action, remove `category={product.category}` from one `ProductCard` in `App.jsx`; that card will display `General`.

## Git and submission

The project is published at **https://github.com/ralphlising-max/product-catalog**.

- `main` contains the Laboratory Exercise 3 version.
- `lab4-live-search` contains the Laboratory Exercise 4 extension. It has separate commits for the SearchBar, filtering and sorting, debounce and title effects, styling, and documentation. It is pushed to `origin` but is not merged into `main`.
