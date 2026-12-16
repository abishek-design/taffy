# Taffykids Storefront

An e-commerce storefront for Taffykids built with React, TypeScript, Tailwind CSS, Vite, and an Express backend featuring a Gemini-powered AI Shopping Assistant.

## Features

- **Storefront & Catalog**: Home page, collection browsing with filtering and sorting, product detail pages with variant/quantity selectors, reviews, and search overlay.
- **Shopping Experience**: Cart drawer and dedicated cart page, wishlist support, and orders/support page.
- **Taffykids AI Assistant**: Interactive chat widget (`ChatAssistantWidget`) backed by `/api/assistant/chat` using `@google/genai` (`gemini-3.5-flash-lite`) with catalog and customer context.

## Tech Stack

- **Frontend**: React 19, React Router DOM, Tailwind CSS v4, Motion, Lucide React, Vite
- **Backend**: Express, `tsx`, `dotenv`, `@google/genai`
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A Google Gemini API key

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (see `.env.example`):
   ```env
   GEMINI_API_KEY="your_gemini_api_key"
   APP_URL="http://localhost:3000"
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The app and API server will run at `http://localhost:3000`.

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `tsx server.ts` | Starts the Express + Vite middleware dev server |
| `build` | `vite build` | Builds the frontend into `dist/` |
| `start` | `node server.ts` | Runs the server (serves `dist/` when `NODE_ENV=production`) |
| `lint` | `tsc --noEmit` | Runs TypeScript type-checking |
| `preview` | `vite preview` | Previews the Vite production build |
| `clean` | `rm -rf dist server.js` | Removes build artifacts |

## API Endpoints

- `GET /api/health` — Health check endpoint (`{ ok: true }`)
- `POST /api/assistant/chat` — Sends conversation messages and optional customer context to the Gemini AI Assistant

## Project Structure

```text
├── server.ts               # Express server, API routes, and Vite integration
├── vite.config.ts          # Vite configuration
├── .env.example            # Environment variable template
└── src/
    ├── components/         # UI components (home, collection, product, layout, common)
    ├── context/            # Auth, Cart, and Wishlist React contexts
    ├── data/               # Products, collections, navigation, and reviews data
    ├── hooks/              # Custom React hooks
    ├── pages/              # Route pages (Home, Collection, Product, Cart, Wishlist, etc.)
    ├── routes/             # Application routing
    ├── styles/             # CSS variables and styling
    ├── types/              # TypeScript type definitions
    └── utils/              # Assistant prompt builder, catalog, cart math, and SEO helpers
```
