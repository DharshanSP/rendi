import { memo } from 'react'
import { useApp } from '../context/AppContext'

const MovieCard = memo(function MovieCard({ movie }) {
  const { watchlist, toggleWatchlist, openMovieDetails } = useApp()
  const isWatchlisted = watchlist.includes(movie.id)

  const handleBookmark = (e) => {
    e.stopPropagation()
    toggleWatchlist(movie.id)
  }

  return (
    <div
      onClick={() => openMovieDetails(movie.id)}
      className="min-w-[220px] max-w-[220px] h-[360px] flex-shrink-0 snap-start rounded-xl overflow-hidden cursor-pointer relative transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02] group"
    >
      <button
        onClick={handleBookmark}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 ${
          isWatchlisted
            ? 'bg-imdb text-dark border-imdb'
            : 'bg-[rgba(10,11,20,0.6)] backdrop-blur-md border border-white/10 text-white'
        }`}
      >
        <i className={`fa-${isWatchlisted ? 'solid' : 'regular'} fa-bookmark text-xs`} />
      </button>

      <div className="w-full h-full relative">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-400 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,11,20,0.95)] via-[rgba(10,11,20,0.4)] to-[rgba(10,11,20,0.1)] p-5 flex flex-col justify-end opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 z-[2]">
          <span className="text-imdb text-xs uppercase font-bold mb-1">{movie.genres[0] || 'Movie'}</span>
          <h3 className="font-heading text-lg font-bold leading-tight mb-2 truncate">{movie.title}</h3>
          <div className="flex justify-between items-center text-xs text-[#9ca3af]">
            <span className="flex items-center gap-1 text-[#f3f4f6] font-semibold">
              <i className="fa-solid fa-star text-imdb" /> {movie.rating}
            </span>
            <span>{movie.releaseYear}</span>
          </div>
        </div>
      </div>
    </div>
  )
})

export default MovieCard
