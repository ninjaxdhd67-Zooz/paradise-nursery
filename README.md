# Paradise Nursery

Paradise Nursery is a React and Redux Toolkit houseplant shop built for the Coursera project. The catalog includes 18 plants across Easy Care, Statement Plants, and Succulents. Each listing shows a photo, description, and price in USD.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local address shown by Vite. Run `npm run build` to create the production site in `dist/`, or `npm run preview` to preview that build.

## Coursera submission files

| Task | File | What it covers |
| --- | --- | --- |
| 1 | [README.md](README.md) | Project name and overview |
| 2 | [AboutUs.jsx](src/AboutUs.jsx) | Company introduction |
| 3 | [App.css](src/App.css) | Landing page background image and styles |
| 4 | [App.jsx](src/App.jsx) | Landing page and Get Started link |
| 5 | [CartSlice.jsx](src/CartSlice.jsx) | Redux cart actions and selectors |
| 6 | [ProductList.jsx](src/ProductList.jsx) | Categories, listings, and Add to Cart |
| 7 | [CartItem.jsx](src/CartItem.jsx) | Quantities, totals, deletion, and checkout placeholder |

The shared [navigation](src/ProductList.jsx) links Home, Plants, and Cart. Its cart badge sums quantities across line items. Quantity changes and deletion update the badge and totals immediately. Decreasing one unit to zero removes the item and re-enables Add to Cart for that plant. The cart lives in memory for the current page session. Checkout displays a Coming Soon message.

The bundled nursery and product photos are generated illustrations of the catalog.
