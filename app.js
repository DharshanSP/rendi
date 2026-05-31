/**
 * rendi — Premium Glassmorphism Movie Platform
 * Core Application Script
 */

// =========================================================================
// 1. DYNAMIC MOVIE DATABASE
// =========================================================================
const movieDatabase = [
    {
        id: "dune-2",
        title: "Dune: Part Two",
        type: "movie",
        rating: 8.6,
        votes: "420K",
        duration: "2h 46m",
        releaseYear: 2024,
        contentRating: "PG-13",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
        tagline: "Long live the fighters.",
        synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
        director: "Denis Villeneuve",
        writers: "Denis Villeneuve, Jon Spaihts, Frank Herbert (novel)",
        cast: [
            { name: "Timothée Chalamet", character: "Paul Atreides", img: "https://images.unsplash.com/photo-1601287110992-761d58a50b5b?q=80&w=150&auto=format&fit=crop" },
            { name: "Zendaya", character: "Chani", img: "https://images.unsplash.com/photo-1596075789776-2310dd3f95b4?q=80&w=150&auto=format&fit=crop" },
            { name: "Rebecca Ferguson", character: "Lady Jessica", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" },
            { name: "Austin Butler", character: "Feyd-Rautha Harkonnen", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/Way9Dexny3w"
    },
    {
        id: "oppenheimer",
        title: "Oppenheimer",
        type: "movie",
        rating: 8.9,
        votes: "680K",
        duration: "3h 0m",
        releaseYear: 2023,
        contentRating: "R",
        genres: ["Biography", "Drama", "History"],
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
        tagline: "The world forever changes.",
        synopsis: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb, illustrating the brilliant mind that sparked the nuclear age and the devastating fallout that followed.",
        director: "Christopher Nolan",
        writers: "Christopher Nolan, Kai Bird (book)",
        cast: [
            { name: "Cillian Murphy", character: "J. Robert Oppenheimer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Emily Blunt", character: "Kitty Oppenheimer", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" },
            { name: "Matt Damon", character: "Leslie Groves", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop" },
            { name: "Robert Downey Jr.", character: "Lewis Strauss", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/uYPbbksJxIg"
    },
    {
        id: "spiderman-tsv",
        title: "Spider-Man: Across the Spider-Verse",
        type: "movie",
        rating: 8.6,
        votes: "350K",
        duration: "2h 20m",
        releaseYear: 2023,
        contentRating: "PG",
        genres: ["Animation", "Action", "Adventure"],
        poster: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1200&auto=format&fit=crop",
        tagline: "It's how you wear the mask.",
        synopsis: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.",
        director: "Joaquim Dos Santos, Kemp Powers",
        writers: "Phil Lord, Christopher Miller",
        cast: [
            { name: "Shameik Moore", character: "Miles Morales", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" },
            { name: "Hailee Steinfeld", character: "Gwen Stacy", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
            { name: "Oscar Isaac", character: "Miguel O'Hara", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/shW9i6k8cB0"
    },
    {
        id: "interstellar",
        title: "Interstellar",
        type: "movie",
        rating: 8.7,
        votes: "2.1M",
        duration: "2h 49m",
        releaseYear: 2014,
        contentRating: "PG-13",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=1200&auto=format&fit=crop",
        tagline: "Mankind was born on Earth. It was never meant to die here.",
        synopsis: "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.",
        director: "Christopher Nolan",
        writers: "Jonathan Nolan, Christopher Nolan",
        cast: [
            { name: "Matthew McConaughey", character: "Cooper", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" },
            { name: "Anne Hathaway", character: "Brand", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
            { name: "Jessica Chastain", character: "Murph", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
        id: "dark-knight",
        title: "The Dark Knight",
        type: "movie",
        rating: 9.0,
        votes: "2.8M",
        duration: "2h 32m",
        releaseYear: 2008,
        contentRating: "PG-13",
        genres: ["Action", "Crime", "Drama"],
        poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?q=80&w=1200&auto=format&fit=crop",
        tagline: "Why So Serious?",
        synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        director: "Christopher Nolan",
        writers: "Jonathan Nolan, Christopher Nolan",
        cast: [
            { name: "Christian Bale", character: "Bruce Wayne / Batman", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" },
            { name: "Heath Ledger", character: "Joker", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" },
            { name: "Gary Oldman", character: "Jim Gordon", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        id: "succession",
        title: "Succession",
        type: "tv",
        rating: 8.9,
        votes: "185K",
        duration: "4 Seasons",
        releaseYear: 2018,
        contentRating: "TV-MA",
        genres: ["Drama"],
        poster: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1200&auto=format&fit=crop",
        tagline: "Who will inherit the empire?",
        synopsis: "The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down from the company.",
        director: "Jesse Armstrong (Creator)",
        writers: "Jesse Armstrong, Lucy Prebble",
        cast: [
            { name: "Brian Cox", character: "Logan Roy", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Jeremy Strong", character: "Kendall Roy", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" },
            { name: "Sarah Snook", character: "Shiv Roy", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/OzYxJV_JH3U"
    },
    {
        id: "breaking-bad",
        title: "Breaking Bad",
        type: "tv",
        rating: 9.5,
        votes: "2.1M",
        duration: "5 Seasons",
        releaseYear: 2008,
        contentRating: "TV-MA",
        genres: ["Crime", "Drama", "Thriller"],
        poster: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop",
        tagline: "Remember my name.",
        synopsis: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family's future.",
        director: "Vince Gilligan (Creator)",
        writers: "Vince Gilligan",
        cast: [
            { name: "Bryan Cranston", character: "Walter White", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop" },
            { name: "Aaron Paul", character: "Jesse Pinkman", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/HhesaQXLuRY"
    },
    {
        id: "avatar-wow",
        title: "Avatar: The Way of Water",
        type: "movie",
        rating: 7.6,
        votes: "490K",
        duration: "3h 12m",
        releaseYear: 2022,
        contentRating: "PG-13",
        genres: ["Sci-Fi", "Action", "Fantasy"],
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?q=80&w=1200&auto=format&fit=crop",
        tagline: "Return to Pandora.",
        synopsis: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
        director: "James Cameron",
        writers: "James Cameron, Rick Jaffa",
        cast: [
            { name: "Sam Worthington", character: "Jake Sully", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
            { name: "Zoe Saldana", character: "Neytiri", img: "https://images.unsplash.com/photo-1596075789776-2310dd3f95b4?q=80&w=150&auto=format&fit=crop" }
        ],
        trailerUrl: "https://www.youtube.com/embed/d9MyW72ELq0"
    }
];

// =========================================================================
// 2. STATE MANAGEMENT & LOCAL STORAGE
// =========================================================================
let watchlist = JSON.parse(localStorage.getItem('rendi_watchlist')) || [];
let userReviews = JSON.parse(localStorage.getItem('rendi_reviews')) || {};
let userRatings = JSON.parse(localStorage.getItem('rendi_ratings')) || {};

let activeHeroSlideIndex = 0;
let heroSliderInterval;
const defaultReviews = {
    "dune-2": [
        { username: "Cinephile99", date: "May 10, 2026", content: "Denis Villeneuve has outdone himself. The sound design and cinematography are unmatched!" },
        { username: "Rebecca_F", date: "May 22, 2026", content: "Absolutely breathtaking adaptation. Timothée and Zendaya share powerful chemistry." }
    ],
    "oppenheimer": [
        { username: "NolanFanatic", date: "June 02, 2025", content: "A masterpieces in tension and sound design. Cillian Murphy's performance is legendary." }
    ]
};

// Seed default reviews if none exist
if (Object.keys(userReviews).length === 0) {
    userReviews = { ...defaultReviews };
    localStorage.setItem('rendi_reviews', JSON.stringify(userReviews));
}

// =========================================================================
// 3. SELECTION OF DOM ELEMENTS
// =========================================================================
const logoBtn = document.getElementById('logo-btn');
const navHomeBtn = document.getElementById('nav-home');
const searchInput = document.getElementById('movie-search');
const clearSearchBtn = document.getElementById('clear-search');
const searchView = document.getElementById('search-view');
const homeView = document.getElementById('home-view');
const searchResultsContainer = document.getElementById('search-results-container');
const searchQueryText = document.getElementById('search-query-text');
const closeSearchBtn = document.getElementById('close-search-btn');

const watchlistSlider = document.getElementById('watchlist-slider');
const watchlistSection = document.getElementById('watchlist-section');
const watchlistCountBadge = document.getElementById('watchlist-count');

const trendingSlider = document.getElementById('trending-slider');
const topRatedSlider = document.getElementById('top-rated-slider');
const tvShowsSlider = document.getElementById('tv-shows-slider');

const heroTrack = document.getElementById('hero-track');
const heroPrevBtn = document.getElementById('hero-prev');
const heroNextBtn = document.getElementById('hero-next');
const heroDotsContainer = document.getElementById('hero-dots-container');

// Modal Elements
const movieModal = document.getElementById('movie-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalPoster = document.getElementById('modal-poster');
const modalGenres = document.getElementById('modal-genres');
const modalTitle = document.getElementById('modal-title');
const modalType = document.getElementById('modal-type');
const modalYear = document.getElementById('modal-year');
const modalDuration = document.getElementById('modal-duration');
const modalContentRating = document.getElementById('modal-content-rating');
const modalRating = document.getElementById('modal-rating');
const modalVotes = document.getElementById('modal-votes');
const modalTagline = document.getElementById('modal-tagline');
const modalSynopsis = document.getElementById('modal-synopsis');
const modalDirector = document.getElementById('modal-director');
const modalWriters = document.getElementById('modal-writers');
const modalCast = document.getElementById('modal-cast');
const modalPlayTrailerBtn = document.getElementById('modal-play-trailer');
const modalWatchlistToggleBtn = document.getElementById('modal-watchlist-toggle');
const videoPlayerCanvas = document.getElementById('video-player-canvas');
const videoBackdropFallback = document.getElementById('video-backdrop-fallback');
const youtubeEmbed = document.getElementById('youtube-embed');

// User Interaction Modal elements
const userStarsSelector = document.getElementById('user-stars-selector');
const rateStatusMsg = document.getElementById('rate-status-msg');
const addReviewForm = document.getElementById('add-review-form');
const reviewUsernameInput = document.getElementById('review-username');
const reviewContentInput = document.getElementById('review-content');
const modalReviewsList = document.getElementById('modal-reviews-list');

// Active movie ID in modal tracker
let currentSelectedMovieId = null;

// =========================================================================
// 4. RENDERING MOVIE CARDS & GRID
// =========================================================================
function createMovieCard(movie) {
    const isWatchlisted = watchlist.includes(movie.id);
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-id', movie.id);
    
    card.innerHTML = `
        <button class="bookmark-btn ${isWatchlisted ? 'active' : ''}" data-id="${movie.id}">
            <i class="fa-${isWatchlisted ? 'solid' : 'regular'} fa-bookmark"></i>
        </button>
        <div class="card-poster">
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
            <div class="card-overlay">
                <span class="card-genre">${movie.genres[0] || 'Movie'}</span>
                <h3 class="card-title">${movie.title}</h3>
                <div class="card-meta">
                    <span class="rating">
                        <i class="fa-solid fa-star yellow-text"></i> ${movie.rating}
                    </span>
                    <span>${movie.releaseYear}</span>
                </div>
            </div>
        </div>
    `;

    // Open detail modal on card click (excluding the bookmark button)
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.bookmark-btn')) {
            openMovieDetails(movie.id);
        }
    });

    // Bookmark trigger
    card.querySelector('.bookmark-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWatchlist(movie.id);
    });

    return card;
}

function renderCollections() {
    // 1. Trending (All movies)
    trendingSlider.innerHTML = '';
    movieDatabase.forEach(movie => {
        trendingSlider.appendChild(createMovieCard(movie));
    });

    // 2. Top Rated (Rating >= 8.5)
    topRatedSlider.innerHTML = '';
    const topRated = [...movieDatabase].sort((a, b) => b.rating - a.rating);
    topRated.forEach(movie => {
        topRatedSlider.appendChild(createMovieCard(movie));
    });

    // 3. TV Shows
    tvShowsSlider.innerHTML = '';
    movieDatabase.filter(m => m.type === 'tv').forEach(tv => {
        tvShowsSlider.appendChild(createMovieCard(tv));
    });

    // 4. Watchlist
    renderWatchlist();
}

function renderWatchlist() {
    watchlistSlider.innerHTML = '';
    watchlistCountBadge.textContent = watchlist.length;
    
    if (watchlist.length === 0) {
        watchlistSection.classList.add('hidden');
    } else {
        watchlistSection.classList.remove('hidden');
        watchlist.forEach(id => {
            const movie = movieDatabase.find(m => m.id === id);
            if (movie) {
                watchlistSlider.appendChild(createMovieCard(movie));
            }
        });
    }
}

function toggleWatchlist(movieId) {
    if (watchlist.includes(movieId)) {
        watchlist = watchlist.filter(id => id !== movieId);
    } else {
        watchlist.push(movieId);
    }
    localStorage.setItem('rendi_watchlist', JSON.stringify(watchlist));
    
    // Update bookmarks across all cards on page
    document.querySelectorAll(`.bookmark-btn[data-id="${movieId}"]`).forEach(btn => {
        const icon = btn.querySelector('i');
        if (watchlist.includes(movieId)) {
            btn.classList.add('active');
            icon.className = 'fa-solid fa-bookmark';
        } else {
            btn.classList.remove('active');
            icon.className = 'fa-regular fa-bookmark';
        }
    });

    // Sync watchlist tray
    renderWatchlist();
    
    // Update modal state if open
    if (currentSelectedMovieId === movieId) {
        updateModalWatchlistBtnState();
    }
}

// =========================================================================
// 5. HERO CAROUSEL / SLIDESHOW SYSTEM
// =========================================================================
function renderHeroCarousel() {
    heroTrack.innerHTML = '';
    heroDotsContainer.innerHTML = '';
    
    // Use top 3 movies for slides
    const featured = movieDatabase.slice(0, 3);
    
    featured.forEach((movie, index) => {
        // Slide track element
        const slide = document.createElement('div');
        slide.className = 'hero-slide';
        slide.innerHTML = `
            <div class="hero-backdrop" style="background-image: url('${movie.backdrop}')"></div>
            <div class="hero-content">
                <span class="hero-slide-badge">Featured Blockbuster</span>
                <h1 class="hero-title">${movie.title}</h1>
                <div class="hero-meta">
                    <span class="rating-chip"><i class="fa-solid fa-star"></i> ${movie.rating}</span>
                    <span>${movie.releaseYear}</span>
                    <span>&bull;</span>
                    <span>${movie.duration}</span>
                    <span>&bull;</span>
                    <span class="cert-badge">${movie.contentRating}</span>
                </div>
                <p class="hero-desc">${movie.synopsis}</p>
                <div class="hero-actions">
                    <button class="btn btn-primary hero-detail-btn" data-id="${movie.id}">
                        <i class="fa-solid fa-circle-info"></i> More Details
                    </button>
                    <button class="btn btn-secondary hero-watchlist-btn" data-id="${movie.id}">
                        <i class="fa-${watchlist.includes(movie.id) ? 'solid' : 'regular'} fa-bookmark"></i> 
                        ${watchlist.includes(movie.id) ? 'In Watchlist' : 'Add Watchlist'}
                    </button>
                </div>
            </div>
        `;
        
        // Navigation binds inside slide content
        slide.querySelector('.hero-detail-btn').addEventListener('click', () => openMovieDetails(movie.id));
        slide.querySelector('.hero-watchlist-btn').addEventListener('click', (e) => {
            toggleWatchlist(movie.id);
            const isWatch = watchlist.includes(movie.id);
            e.target.innerHTML = `<i class="fa-${isWatch ? 'solid' : 'regular'} fa-bookmark"></i> ${isWatch ? 'In Watchlist' : 'Add Watchlist'}`;
        });

        heroTrack.appendChild(slide);

        // Dot Navigation element
        const dot = document.createElement('div');
        dot.className = `hero-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToHeroSlide(index));
        heroDotsContainer.appendChild(dot);
    });

    startHeroSlideshow();
}

function goToHeroSlide(index) {
    activeHeroSlideIndex = index;
    const totalSlides = heroTrack.children.length;
    if (activeHeroSlideIndex >= totalSlides) activeHeroSlideIndex = 0;
    if (activeHeroSlideIndex < 0) activeHeroSlideIndex = totalSlides - 1;
    
    heroTrack.style.transform = `translateX(-${activeHeroSlideIndex * 100}%)`;
    
    // Update dots style
    const dots = heroDotsContainer.children;
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('active', i === activeHeroSlideIndex);
    }
}

function startHeroSlideshow() {
    clearInterval(heroSliderInterval);
    heroSliderInterval = setInterval(() => {
        goToHeroSlide(activeHeroSlideIndex + 1);
    }, 6000);
}

// Slides nav bindings
heroPrevBtn.addEventListener('click', () => {
    goToHeroSlide(activeHeroSlideIndex - 1);
    startHeroSlideshow();
});
heroNextBtn.addEventListener('click', () => {
    goToHeroSlide(activeHeroSlideIndex + 1);
    startHeroSlideshow();
});

// =========================================================================
// 6. PROGRAMMATIC CAROUSEL RAIL SLIDERS
// =========================================================================
function setupSliderNavigation(prevBtnId, nextBtnId, sliderId) {
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const slider = document.getElementById(sliderId);
    
    if (prevBtn && nextBtn && slider) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -460, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: 460, behavior: 'smooth' });
        });
    }
}

setupSliderNavigation('trending-prev', 'trending-next', 'trending-slider');
setupSliderNavigation('top-rated-prev', 'top-rated-next', 'top-rated-slider');
setupSliderNavigation('tv-shows-prev', 'tv-shows-next', 'tv-shows-slider');
setupSliderNavigation('watchlist-prev', 'watchlist-next', 'watchlist-slider');

// =========================================================================
// 7. IMMERSIVE MOVIE DETAIL MODAL
// =========================================================================
function openMovieDetails(movieId) {
    const movie = movieDatabase.find(m => m.id === movieId);
    if (!movie) return;

    currentSelectedMovieId = movieId;

    // Reset video area state
    youtubeEmbed.classList.add('hidden');
    youtubeEmbed.src = '';
    videoPlayerCanvas.classList.remove('hidden');
    videoBackdropFallback.src = movie.backdrop;

    // Populate data fields
    modalBackdrop.style.backgroundImage = `url('${movie.backdrop}')`;
    modalPoster.src = movie.poster;
    modalTitle.textContent = movie.title;
    modalType.textContent = movie.type === 'tv' ? 'TV Show' : 'Movie';
    modalYear.innerHTML = `<i class="fa-regular fa-calendar"></i> ${movie.releaseYear}`;
    modalDuration.innerHTML = `<i class="fa-regular fa-clock"></i> ${movie.duration}`;
    modalContentRating.textContent = movie.contentRating;
    modalRating.textContent = movie.rating;
    modalVotes.textContent = `${movie.votes} votes`;
    modalTagline.textContent = movie.tagline ? `"${movie.tagline}"` : '';
    modalSynopsis.textContent = movie.synopsis;
    modalDirector.textContent = movie.director;
    modalWriters.textContent = movie.writers;

    // Genres Injection
    modalGenres.innerHTML = '';
    movie.genres.forEach(g => {
        const span = document.createElement('span');
        span.className = 'genre-badge';
        span.textContent = g;
        modalGenres.appendChild(span);
    });

    // Cast Injection
    modalCast.innerHTML = '';
    if (movie.cast && movie.cast.length > 0) {
        movie.cast.forEach(actor => {
            const card = document.createElement('div');
            card.className = 'cast-card';
            card.innerHTML = `
                <div class="cast-img-wrapper">
                    <img src="${actor.img}" alt="${actor.name}" onerror="this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop'">
                </div>
                <div class="cast-name" title="${actor.name}">${actor.name}</div>
                <div class="cast-character" title="${actor.character}">${actor.character}</div>
            `;
            modalCast.appendChild(card);
        });
    } else {
        modalCast.innerHTML = '<p class="text-muted">Cast details unavailable.</p>';
    }

    // Set Watchlist Toggle Button State
    updateModalWatchlistBtnState();

    // Trailer click binder
    modalPlayTrailerBtn.onclick = () => playTrailer(movie.trailerUrl);
    videoPlayerCanvas.onclick = () => playTrailer(movie.trailerUrl);

    // Initializing Ratings & Reviews
    initStarsRatingSystem(movieId);
    renderReviews(movieId);

    // Show modal
    movieModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Lock main scroll
}

function playTrailer(url) {
    if (url) {
        videoPlayerCanvas.classList.add('hidden');
        youtubeEmbed.classList.remove('hidden');
        // Add autoplay trigger
        youtubeEmbed.src = `${url}?autoplay=1`;
    }
}

function updateModalWatchlistBtnState() {
    const isWatch = watchlist.includes(currentSelectedMovieId);
    modalWatchlistToggleBtn.innerHTML = `<i class="fa-${isWatch ? 'solid' : 'regular'} fa-bookmark"></i> ${isWatch ? 'Remove Watchlist' : 'Add Watchlist'}`;
    modalWatchlistToggleBtn.className = `btn ${isWatch ? 'btn-secondary' : 'btn-primary'}`;
}

modalWatchlistToggleBtn.addEventListener('click', () => {
    if (currentSelectedMovieId) {
        toggleWatchlist(currentSelectedMovieId);
    }
});

// Close modal
function closeModal() {
    movieModal.classList.add('hidden');
    youtubeEmbed.src = ''; // Stop video playback
    document.body.style.overflow = ''; // Unlock scroll
    currentSelectedMovieId = null;
}

closeModalBtn.addEventListener('click', closeModal);
movieModal.addEventListener('click', (e) => {
    if (e.target === movieModal) closeModal();
});

// =========================================================================
// 8. INTERACTIVE STAR RATINGS SYSTEM (1-10 Stars)
// =========================================================================
function initStarsRatingSystem(movieId) {
    userStarsSelector.innerHTML = '';
    const userRating = userRatings[movieId] || 0;

    for (let i = 1; i <= 10; i++) {
        const star = document.createElement('i');
        star.className = `fa-star user-star ${i <= userRating ? 'fa-solid selected' : 'fa-regular'}`;
        star.setAttribute('data-value', i);
        
        // Star hovers
        star.addEventListener('mouseover', () => highlightStars(i));
        star.addEventListener('mouseout', resetStarsHighlight);
        
        // Star click submit
        star.addEventListener('click', () => {
            submitRating(movieId, i);
        });

        userStarsSelector.appendChild(star);
    }

    updateRatingMessage(userRating);
}

function highlightStars(rating) {
    const stars = userStarsSelector.querySelectorAll('.user-star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid', 'hovered');
        } else {
            star.classList.remove('fa-solid', 'hovered');
            star.classList.add('fa-regular');
        }
    });
}

function resetStarsHighlight() {
    const stars = userStarsSelector.querySelectorAll('.user-star');
    const userRating = userRatings[currentSelectedMovieId] || 0;
    
    stars.forEach((star, index) => {
        star.classList.remove('hovered');
        if (index < userRating) {
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid', 'selected');
        } else {
            star.classList.remove('fa-solid', 'selected');
            star.classList.add('fa-regular');
        }
    });
}

function submitRating(movieId, rating) {
    userRatings[movieId] = rating;
    localStorage.setItem('rendi_ratings', JSON.stringify(userRatings));
    
    // Re-render star values
    initStarsRatingSystem(movieId);
}

function updateRatingMessage(rating) {
    if (rating > 0) {
        rateStatusMsg.innerHTML = `<span class="yellow-text font-weight-bold">${rating}/10</span> Rated`;
    } else {
        rateStatusMsg.textContent = 'Rate this';
    }
}

// =========================================================================
// 9. PERSISTENT USER REVIEWS SYSTEM
// =========================================================================
function renderReviews(movieId) {
    modalReviewsList.innerHTML = '';
    const reviews = userReviews[movieId] || [];

    if (reviews.length === 0) {
        modalReviewsList.innerHTML = '<p class="text-muted text-center py-3">No reviews yet. Be the first to share your thoughts!</p>';
        return;
    }

    reviews.forEach(review => {
        const item = document.createElement('div');
        item.className = 'review-item';
        item.innerHTML = `
            <div class="review-header">
                <span class="review-user"><i class="fa-solid fa-user-circle"></i> ${review.username}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <p class="review-text">${review.content}</p>
        `;
        modalReviewsList.appendChild(item);
    });
}

addReviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentSelectedMovieId) return;

    const username = reviewUsernameInput.value.trim();
    const content = reviewContentInput.value.trim();

    if (!username || !content) return;

    const newReview = {
        username: username,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        content: content
    };

    if (!userReviews[currentSelectedMovieId]) {
        userReviews[currentSelectedMovieId] = [];
    }

    userReviews[currentSelectedMovieId].unshift(newReview); // Newest first
    localStorage.setItem('rendi_reviews', JSON.stringify(userReviews));

    // Reset inputs
    reviewUsernameInput.value = '';
    reviewContentInput.value = '';

    // Re-render
    renderReviews(currentSelectedMovieId);
});

// =========================================================================
// 10. REAL-TIME SEARCH FILTER SYSTEM
// =========================================================================
function performSearch(query) {
    const q = query.trim().toLowerCase();
    
    if (q === '') {
        closeSearchResults();
        return;
    }

    searchQueryText.textContent = query;
    searchResultsContainer.innerHTML = '';
    
    // Filter database
    const matches = movieDatabase.filter(movie => {
        const titleMatch = movie.title.toLowerCase().includes(q);
        const genreMatch = movie.genres.some(genre => genre.toLowerCase().includes(q));
        const castMatch = movie.cast.some(actor => actor.name.toLowerCase().includes(q));
        return titleMatch || genreMatch || castMatch;
    });

    if (matches.length === 0) {
        searchResultsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0;" class="text-muted">
                <i class="fa-solid fa-face-frown" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                No titles or characters found matching "${query}"
            </div>
        `;
    } else {
        matches.forEach(movie => {
            searchResultsContainer.appendChild(createMovieCard(movie));
        });
    }

    // Switch views
    homeView.classList.add('hidden');
    searchView.classList.remove('hidden');
    clearSearchBtn.style.display = 'block';
}

function closeSearchResults() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    searchView.classList.add('hidden');
    homeView.classList.remove('hidden');
}

searchInput.addEventListener('input', (e) => {
    performSearch(e.target.value);
});

clearSearchBtn.addEventListener('click', closeSearchResults);
closeSearchBtn.addEventListener('click', closeSearchResults);

// Navigation Home Action
function goHome(e) {
    if (e) e.preventDefault();
    closeSearchResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

logoBtn.addEventListener('click', goHome);
navHomeBtn.addEventListener('click', goHome);

// =========================================================================
// 11. INITIALIZATION ON LOAD
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderCollections();
    renderHeroCarousel();
});
