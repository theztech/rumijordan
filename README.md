# Rumi Café & Deli website

This is the Next.js website for Rumi Café and Rumi Deli. The menu pages load their current items from published CSV feeds.

## Local setup

Copy `.env.example` to `.env.local` and set `SHEET_CSV_URL` and `DELI_SHEET_CSV_URL` to the published CSV URLs for the café and deli menus. Both values must be available when building for production so the menu pages can be prerendered with their products.

Then run `pnpm install` and `pnpm dev`. Open http://localhost:3000.

If either CSV URL is missing or unavailable, its menu is replaced with an unavailable message and the server logs the affected variable. No product data or product structured data is generated for an unavailable Deli menu.
