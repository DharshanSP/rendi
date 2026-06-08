# rendi — Premium Glassmorphism IMDb Clone

**rendi** is a high-fidelity cinematic catalog and IMDb clone built with React + Vite and a premium **Glassmorphism** design system. Discover movies, search in real time, build a watchlist, rate with a 10-star system, and write persistent reviews.

---

## Features

* **Glassmorphism Aesthetic** — Frosted-glass panels (`backdrop-filter: blur(16-24px)`), radial mesh gradients, floating headers, and subtle glow effects.
* **Autoplay Hero Slideshow** — Animated home header showcasing featured blockbusters with metadata and instant actions.
* **Immersive Detail Modal** — Full-screen overlay with poster, cast grid, synopsis, embedded YouTube trailer, and review section.
* **Instant Search** — Keystroke-based filtering across titles, genres, and cast names.
* **10-Star Ratings** — Interactive star selector saved to `localStorage`.
* **User Reviews** — Submit written reviews with custom username; prepended in real time.
* **Dynamic Watchlist** — Bookmark movies with a badge counter and dedicated watchlist slider.
* **Keyboard & Screen Reader Accessible** — Escape closes modal, `aria-label` on all controls, `role="dialog"` on modal.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js (via Vite) |
| Language | JavaScript (JSX) |
| UI | React 19 |
| Build | Vite 8 + @vitejs/plugin-react |
| Styling | Tailwind CSS 3 + PostCSS + Autoprefixer |
| Icons | FontAwesome 6.4 (CDN) |
| Fonts | Outfit (headings), Plus Jakarta Sans (body) |
| Persistence | `localStorage` (watchlist, ratings, reviews) |

---

## File Structure

```
rendi/
├── index.html               # Vite entry HTML
├── package.json             # Dependencies & scripts
├── vite.config.js           # Vite config
├── tailwind.config.js       # Tailwind theme & animations
├── postcss.config.js        # PostCSS plugins
├── .gitignore
├── README.md
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # Root component (routing, background meshes)
│   ├── index.css            # Tailwind directives + glassmorphism CSS
│   ├── data/
│   │   └── movies.js        # Movie database (8 entries)
│   ├── context/
│   │   └── AppContext.jsx   # Global state via Context + localStorage
│   └── components/
│       ├── Header.jsx       # Fixed navbar with search
│       ├── HeroCarousel.jsx # Autoplay hero slideshow
│       ├── MovieSlider.jsx  # Horizontal scrollable rows
│       ├── MovieCard.jsx    # Movie poster card (memoized)
│       ├── MovieModal.jsx   # Full detail modal (Escape to close)
│       ├── SearchView.jsx   # Search results page
│       ├── StarRating.jsx   # 10-star interactive rating
│       ├── ReviewForm.jsx   # Review submission form
│       ├── ReviewList.jsx   # User reviews display
│       └── Footer.jsx       # Site footer with navigation
└── dist/                    # Production build output
```

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev        # → http://localhost:5173

# Production build
npm run build      # → dist/

# Preview production build
npm run preview    # → http://localhost:4173
```

---

## Usage

* **Hover** movie cards for a smooth reveal of genres, title, and rating.
* **Click** a card to open the detail modal — view the synopsis, cast, trailer, and reviews.
* **Type** in the search bar to instantly filter movies, genres, or cast members.
* **Click the bookmark icon** to add/remove movies from your watchlist.
* **Rate movies** with the interactive 10-star system.
* **Write reviews** with a custom username — they persist in the browser.
* **Press Escape** or click outside the modal to close it.
