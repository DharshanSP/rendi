import { useApp } from './context/AppContext'
import { movieDatabase } from './data/movies'
import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import MovieSlider from './components/MovieSlider'
import SearchView from './components/SearchView'
import MovieModal from './components/MovieModal'
import Footer from './components/Footer'

function HomeView() {
  const { watchlist } = useApp()
  const topRated = [...movieDatabase].sort((a, b) => b.rating - a.rating)
  const tvShows = movieDatabase.filter((m) => m.type === 'tv')
  const watchlistMovies = watchlist
    .map((id) => movieDatabase.find((m) => m.id === id))
    .filter(Boolean)

  return (
    <main className="relative z-20 pt-4 pb-20">
      <HeroCarousel />

      <div className="max-w-[1400px] mx-auto px-8 flex flex-col gap-12">
        {watchlistMovies.length > 0 && (
          <MovieSlider
            id="watchlist-section"
            title="My Watchlist"
            icon="fa-solid fa-bookmark"
            movies={watchlistMovies}
          />
        )}

        <MovieSlider
          id="trending-section"
          title="Trending Now"
          icon="fa-solid fa-fire"
          movies={movieDatabase}
        />

        <MovieSlider
          id="top-rated-section"
          title="Top Rated"
          icon="fa-solid fa-star"
          movies={topRated}
        />

        {tvShows.length > 0 && (
          <MovieSlider
            id="tv-shows-section"
            title="Popular TV Shows"
            icon="fa-solid fa-tv"
            movies={tvShows}
          />
        )}
      </div>
    </main>
  )
}

export default function App() {
  const { view } = useApp()

  return (
    <div className="min-h-screen bg-[#07080f] text-[#f3f4f6] font-body overflow-x-hidden">
      <div className="bg-mesh bg-mesh-1" />
      <div className="bg-mesh bg-mesh-2" />
      <div className="bg-mesh bg-mesh-3" />

      <Header />
      {view === 'search' ? <SearchView /> : <HomeView />}
      <MovieModal />
      <Footer />
    </div>
  )
}
