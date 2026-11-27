# CvSU Mini Store

A Mini Product Catalog built with **React + Vite** for **Laboratory Exercise 3: React Props and Component Communication** (DCIT26: Application Development and Emerging Technologies).

## Features

- 8 products in `src/data/products.js`, each with `id`, `title`, `price`, `category`, and `inStock`
- Reusable `ProductCard` component with destructured props
- Default category (`"General"`) when `category` is not passed
- Peso prices formatted with two decimals (for example, `₱1,299.00`)
- Conditional rendering for in-stock and out-of-stock products
- Faded card style and a disabled button when a product is out of stock
- `children` badges (`New` and `Sale`) passed into selected cards
- Cart message updated through the `onAddToCart` callback prop
- Responsive product grid

## Project structure

```
product-catalog/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx
│   │   └── ProductCard.css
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

## Lab requirements checklist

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

## Guide questions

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

## Notes

- To see the default category in action, remove `category={product.category}` from one `ProductCard` in `App.jsx`; that card will display `General`.
- `useState` is used only in `App`, as required. Laboratory Exercise 4 covers it in more detail.

## Git and submission

The repository already contains five commits on the `main` branch:

```text
docs: answer the guide questions
feat: render catalog and connect onAddToCart callback
feat: build reusable ProductCard with stock states
feat: add product data
chore: set up Vite React project
```

To publish it, create an empty repository on GitHub, then run:

```bash
git remote add origin https://github.com/<your-username>/product-catalog.git
git push -u origin main
```

Submit the GitHub repository link.
