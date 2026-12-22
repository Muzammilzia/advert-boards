# Advert Boards
Use Node.js 24 and run `npm ci`, then `npm run dev`. Open http://127.0.0.1:3000.

The gallery links to /city-signal/a, /night-shift/a and /the-avenue/a. Replace a with b for the second palette. Select a swatch on a detail page to copy its hex code. Explore boards opens a local sample gallery.

Edit app/themes.ts for theme data and app/styles.css for typography and layout. The Photo component in app/Board.tsx displays the three billboard regions of public/reference.webp using CSS. Replace these with original high-resolution photographs when available.

Run `npm run build` then `npm start` for production testing.
