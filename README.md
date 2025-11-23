# PantryPilot — Mini Project 1

PantryPilot is a multi-page recipe explorer that lets you search meals, filter by category, and grab a random recipe. The frontend is static HTML/CSS/JS, and the backend is a small Express proxy that serves MealDB data as JSON.

## Features
- Home: hero search, category grid, featured random meal, popular recipes.
- Browse: live search, category filter, A–Z/Z–A sort, sticky filter bar, empty state.
- Random: “Get Random Recipe” button with dice hover animation, tags, external links.
- Shared: reusable recipe cards, semantic structure, query-driven navigation.
- Responsive helpers: Bootstrap grid/utility classes layered under custom CSS (design stays custom).
- Mobile-friendly: burger menu nav, stacked search bar on small screens, auto-fit grids for cards/filters.

## Tech Stack
- Frontend: vanilla JS, semantic HTML, CSS (globals + per-page files), template cloning, debounced inputs.
- Responsive layer: Bootstrap 5 utilities for layout/grid; custom CSS remains the visual source of truth.
- Navigation: lightweight JS toggle (`nav.js`) for mobile menu.
- Backend: Node + Express, Axios proxy to https://www.themealdb.com.
- API routes: `/api/meals`, `/api/meals/categories`, `/api/meals/search?q`, `/api/meals/by-category?c`, `/api/meals/random`, `/api/meals/:id`.

## Project Structure
```
.
└── cookbook-on-e/
    ├── backend/
    │   ├── server.js
    │   ├── routes/meals.js
    │   ├── package.json
    │   └── package-lock.json
    └── frontend/
        ├── index.html
        ├── browse.html
        ├── random.html
        ├── css/
        │   ├── globals.css
        │   ├── home.css
        │   ├── browse.css
        │   └── random.css
        └── js/
            ├── home.js
            ├── browse.js
            ├── random.js
            └── utils.js
```

## Running Locally
1) Start backend (serves API + static frontend):
```
cd cookbook-on-e/backend
npm install
npm run dev
```
2) Open http://localhost:3000 to use the app.

## Running on Render
- Deployed frontend/backed at: https://pantrypilot-5l55.onrender.com
- Frontend JS auto-selects API base:
  - On Render: https://pantrypilot-5l55.onrender.com/api/meals
  - Local: /api/meals (served by the local backend)
  - Vercel frontend: points to the Render API base

## Deployment Notes
- Render app: https://pantrypilot-5l55.onrender.com
- Backend/Frontend served from the same Render service (API base: https://pantrypilot-5l55.onrender.com/api/meals).
- Vercel static frontend (points to Render API): https://pantry-pilot-plum.vercel.app/
- Frontend auto-detects host: on Vercel it hits the Render API base; locally it falls back to `/api/meals`.
- No build step required (static frontend + Node backend).
- Environment: Node 18+ with Axios + Express.

## Data Flow
- Frontend requests MealDB data through the Express proxy (Axios).
- Responses are normalized and rendered into templates (cards, hero, grids).
- URL params drive browse filters/search; random page accepts `?id=` for deep links.

## Future Ideas
- Full recipe detail page, favorites, nutrition info, dark mode, more filters.
