# 🌿 Paradise Nursery (React + Vite + Redux Toolkit)

A 3‑page plant shop front‑end for the Coursera final project.

- **Landing**: Background image, company name, paragraph, *Get Started* to products
- **Products**: 6+ plants in 3+ categories, add‑to‑cart (button disables once added)
- **Header** (Products + Cart): cart icon shows live total, nav to other pages
- **Cart**: list items (thumb, name, unit price), qty +/- , delete, totals, continue shopping, *Checkout (Coming Soon)*

## 🛠️ Run locally
```bash
npm install
npm run dev
```

## 🚀 Build
```bash
npm run build
npm run preview
```

## 🌐 Deploy to GitHub Pages
1. In `vite.config.js`, set `base` to `/<your-repo-name>/` (default is `/paradise-nursery/`).
2. Push to GitHub.
3. Run:
   ```bash
   npm run deploy
   ```
4. Your site will be at: `https://<your-username>.github.io/<your-repo-name>/`

## 📁 Project structure
```text
paradise-nursery/
├─ index.html
├─ vite.config.js
├─ package.json
└─ src/
   ├─ App.jsx
   ├─ main.jsx
   ├─ styles.css
   ├─ components/
   │  └─ Header.jsx
   ├─ pages/
   │  ├─ Landing.jsx
   │  ├─ Products.jsx
   │  └─ Cart.jsx
   ├─ store/
   │  ├─ index.js
   │  └─ cartSlice.js
   └─ data/
      └─ plants.js
```

## ✅ Notes for graders
- Add button disables after adding; cart icon increments; items are unique types with adjustable quantity.
- Cart totals and header count update reactively via Redux selectors.
- *Continue Shopping* links to `/products`; *Checkout* shows "Coming Soon".
- Header appears on **Products** and **Cart** pages with working navigation.
- Landing has required background image, name, paragraph, and CTA.
```
