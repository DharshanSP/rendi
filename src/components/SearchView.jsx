import { useApp } from '../context/AppContext'
import MovieCard from './MovieCard'

export default function SearchView() {
  const { searchQuery, searchResults, closeSearch } = useApp()

  return (
    <main className="main-content container pt-32 pb-20 relative z-20 max-w-[1400px] mx-auto px-8">
      <section className="glass-panel p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-heading text-xl md:text-2xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-magnifying-glass text-imdb" /> Search Results for "
            <span className="text-imdb">{searchQuery}</span>"
          </h2>
          <button
            onClick={closeSearch}
            className="bg-white/[0.05] border border-white/10 text-[#f3f4f6] px-4 py-2 rounded-full cursor-pointer font-body transition-all duration-200 hover:bg-white/[0.15]"
          >
            <i className="fa-solid fa-arrow-left" /> Back Home
          </button>
        </div>

        {searchResults.length === 0 ? (
          <div className="text-center py-16 text-[#9ca3af]">
            <i className="fa-solid fa-face-frown text-5xl block mb-4" />
            No titles or characters found matching &ldquo;{searchQuery}&rdquo;
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-4">
            {searchResults.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
