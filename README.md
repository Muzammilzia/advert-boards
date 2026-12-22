# Advert Boards

Use Node.js 24 and run `npm ci`, then `npm run dev`. Open http://127.0.0.1:3000.

The active pages are the landing page at `/` and the contact form at `/contact-us`.

## Design archive

The original gallery routes live in `extra/app/`, with unused images in `extra/public/` and screenshots in `extra/screenshots/`. The previous theme redirects are preserved in `extra/next.config.ts`. To restore the galleries, move their folders and assets back to the corresponding app and public directories. They share components and images with the live pages.

Run `npm run build` then `npm start` for production testing.
