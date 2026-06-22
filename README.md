# 📦 StockLite

A modern, responsive inventory management app built with **React**, **Framer Motion**, and **Tailwind CSS**. Track product stock in real time with smooth animations and persistent local storage.

---

## ✨ Features

- **Add products** — Enter brand, name, and quantity to instantly add items to inventory
- **Increase / Decrease stock** — Adjust quantities with +/- buttons per product
- **Delete products** — Remove items with a confirmation modal to prevent accidental deletions
- **Search / Filter** — Filter products live by brand or name
- **Out-of-stock indicator** — Items with zero quantity are visually dimmed and the decrease button is disabled
- **Animated list** — Smooth entry, exit (spin + blur), and layout transitions via Framer Motion
- **Persistent storage** — Product data is saved to `localStorage` and survives page refreshes

---

## 🗂️ Project Structure

```
src/
├── App.jsx               # Main app logic (state, handlers, layout)
├── Components/
│   └── ProductItem.jsx   # Individual product card component
├── index.css             # Tailwind CSS import
└── main.jsx              # React entry point
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/safakelitas/StockLite.git
cd StockLite

# Install dependenciesber
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI framework |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [Vite](https://vitejs.dev/) | Build tool & dev server |

---

## 🧩 Component Overview

### `App.jsx`

The root component manages all application state:

| State | Type | Description |
|---|---|---|
| `products` | `Array` | Full list of products (persisted to `localStorage`) |
| `brand` | `String` | Brand input field value |
| `name` | `String` | Product name input field value |
| `quantity` | `Number` | Quantity input field value |
| `search` | `String` | Live search query |
| `deleteTarget` | `Number \| null` | ID of the product pending deletion |

**Key handlers:**

- `addProduct(e)` — Validates form and prepends a new product to the list
- `increaseQty(id)` — Increments quantity for the matching product
- `decreaseQty(id)` — Decrements quantity (minimum 0)
- `confirmDelete(id)` — Sets `deleteTarget` to open the confirmation modal
- `handleDelete()` — Removes the target product and clears `deleteTarget`

---

### `ProductItem.jsx`

A single animated product card rendered inside an `AnimatePresence` block.

**Props:**

| Prop | Type | Description |
|---|---|---|
| `product` | `Object` | `{ id, brand, name, quantity }` |
| `onIncrease` | `Function` | Called with `product.id` to increase stock |
| `onDecrease` | `Function` | Called with `product.id` to decrease stock |
| `onDelete` | `Function` | Called with `product.id` to trigger delete confirmation |

**Exit animation:** When removed, the card rotates 360°, flies upward, scales down, and blurs out over 0.6 seconds.

---

## 💾 Local Storage

Product data is automatically saved under the key `safak_products` in `localStorage`. On first load, if no saved data is found, a default set of 20 sample products is loaded.

```js
// Saving
localStorage.setItem("safak_products", JSON.stringify(products));

// Loading
const saved = localStorage.getItem("safak_products");
return saved ? JSON.parse(saved) : initialProducts;
```

---

## 📸 UI

|               Home               |
|----------------------------------|
| ![](screenshots/mainpage.png) |

---

## 📄 License

This project is open source.
