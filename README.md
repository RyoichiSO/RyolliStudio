# Ryolli Studio website

Static site built with vanilla JavaScript and [Vite](https://vitejs.dev).

## Setup

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into /dist
npm run preview   # preview the build
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Edit content

- Packages, prices, add-ons, booths: `src/data.js`
- Colors and fonts: `src/style.css` (`:root` variables)
- Booking form email: `CONTACT_EMAIL` in `src/main.js`
