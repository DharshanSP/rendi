# 🎬 rendi — Premium Glassmorphism IMDb Clone

**rendi** is a high-fidelity cinematic catalog and IMDb clone website built with modern, ultra-sleek **Glassmorphism** styling principles. This client-side application enables users to discover featured films, search a database in real time, build a personalized watchlist, grade movies with an interactive 10-star rating selector, and write persistent user reviews.

---

## ✨ Features

* **💎 Pure Glassmorphism Aesthetic**: Beautiful frosted-glass panels (`backdrop-filter: blur(20px)`), ultra-fine borders with light glows, deep radial mesh gradients, and floating headers.
* **🎠 Autoplay Hero Slideshow**: An animated home header showcase displaying top blockbuster films with descriptions, IMDb rating badges, and instant actions.
* **📱 Immersive Detail Modals**: High-fidelity movie profiles that present casting tables, synopses, and embedded trailer feeds.
* **🔍 Instant Search Engine**: Keystroke-based search filtering that searches titles, genres, and cast lists instantly.
* **⭐ Interactive 10-Star Ratings**: Persistent stars selector allowing users to submit ratings that save straight to browser memory.
* **💬 Review Board & Editor**: Users can add written reviews under customized usernames, immediately prepending reviews lists.
* **📌 Dynamic Watchlist**: Personalized lists showing movies added by the user, persisted via `localStorage` and updated in real-time across the navbar badge and list sliders.

---

## 🛠️ Technology Stack

* **Structure**: Semantic HTML5 with Google Fonts (Outfit, Plus Jakarta Sans) and FontAwesome icon kits.
* **Styling**: Vanilla CSS (Variables, radial ambient background meshes, custom scrollbars, and keyframe transitions).
* **Logic**: Vanilla ES6+ Javascript (Dynamic renders, search matching algorithms, client data models, and LocalStorage pipelines).

---

## 📁 File Structure

```text
rendi/
├── index.html     # Page architecture, modals, headers, and footer blocks
├── style.css      # Custom variables, glass filters, layouts, and animations
├── app.js         # Interactive database, search, ratings, reviews, and watchlist engines
└── README.md      # Project details, technology summary, and guides
```

---

## 🚀 Quick Start / How to Run

1. Clone or download this project folder to your local machine.
2. Open `index.html` directly in any web browser (Chrome, Firefox, Safari, Edge, etc.).
3. Interact with the elements:
   * **Hover** cards to witness smooth parallax scaling and glowing strokes.
   * **Click** a film to view the details sheet, play trailers, rate, and review.
   * **Type** in the search bar to locate specific genres or characters.
   * **Bookmark** movies to watch the Watchlist update in real-time.
