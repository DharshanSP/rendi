import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import StarRating from './StarRating'
import ReviewForm from './ReviewForm'
import ReviewList from './ReviewList'

export default function MovieModal() {
  const { selectedMovieId, closeMovieDetails, getMovie, watchlist, toggleWatchlist } = useApp()
  const [playing, setPlaying] = useState(false)

  const movie = getMovie(selectedMovieId)

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') closeMovieDetails() }
    if (selectedMovieId) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [selectedMovieId, closeMovieDetails])

  if (!movie) return null

  const isWatchlisted = watchlist.includes(movie.id)

  const playTrailer = () => setPlaying(true)

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-xl z-[2000] flex items-center justify-center p-4 opacity-100 pointer-events-auto transition-opacity duration-500"
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.title} details`}
      onClick={(e) => { if (e.target === e.currentTarget) closeMovieDetails() }}
    >
      <div className="glass-panel-heavy relative w-full max-w-[1200px] h-[85vh] max-h-[900px] overflow-y-auto flex flex-col">
        <button
          onClick={closeMovieDetails}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 text-[#f3f4f6] flex items-center justify-center text-lg cursor-pointer transition-all duration-200 hover:bg-imdb hover:text-dark hover:border-imdb hover:rotate-90"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div
          className="absolute top-0 left-0 w-full h-[380px] bg-cover bg-[center_20%] blur-xl opacity-15 pointer-events-none z-0"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        />
        <div className="absolute top-0 left-0 w-full h-[380px] bg-gradient-to-b from-transparent to-[rgba(13,15,24,0.95)] z-0 pointer-events-none" />

        <div className="relative z-10 p-6 md:p-10">
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 mb-10">
            <div className="w-[180px] md:w-[250px] h-[270px] md:h-[370px] rounded-xl overflow-hidden flex-shrink-0 mx-auto md:mx-0">
              <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col justify-center text-center md:text-left">
              <div className="flex flex-wrap gap-2 mb-3 justify-center md:justify-start">
                {movie.genres.map((g) => (
                  <span key={g} className="bg-white/[0.05] border border-white/10 px-3 py-1 rounded-full text-xs font-medium">
                    {g}
                  </span>
                ))}
              </div>

              <h1 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight mb-3">{movie.title}</h1>

              <div className="flex items-center gap-4 md:gap-6 text-sm text-[#9ca3af] mb-6 flex-wrap justify-center md:justify-start">
                <span className="bg-[rgba(245,197,24,0.15)] text-imdb border border-[rgba(245,197,24,0.3)] px-1.5 py-0.5 rounded font-bold text-xs uppercase">
                  {movie.type === 'tv' ? 'TV Show' : 'Movie'}
                </span>
                <span><i className="fa-regular fa-calendar" /> {movie.releaseYear}</span>
                <span><i className="fa-regular fa-clock" /> {movie.duration}</span>
                <span className="border border-[#9ca3af] px-1.5 py-0.5 rounded text-xs font-semibold">{movie.contentRating}</span>
              </div>

              <div className="flex gap-6 md:gap-8 mb-6 flex-wrap justify-center md:justify-start">
                <div>
                  <span className="text-xs text-[#9ca3af] uppercase font-bold tracking-wider">Rendi Rating</span>
                  <div className="flex items-center gap-2 mt-1">
                    <i className="fa-solid fa-star text-imdb text-2xl" />
                    <div>
                      <strong className="text-xl font-heading">{movie.rating}</strong>
                      <span className="text-[#9ca3af] text-sm">/10</span>
                      <span className="block text-xs text-[#9ca3af] -mt-0.5">{movie.votes} votes</span>
                    </div>
                  </div>
                </div>
                <div className="border-l border-white/10 pl-6 md:pl-8">
                  <span className="text-xs text-[#9ca3af] uppercase font-bold tracking-wider">Your Rating</span>
                  <div className="mt-1">
                    <StarRating movieId={movie.id} />
                  </div>
                </div>
              </div>

              {movie.tagline && (
                <p className="italic text-[#9ca3af] mb-6 text-base">&ldquo;{movie.tagline}&rdquo;</p>
              )}

              <div className="flex gap-3 justify-center md:justify-start">
                <button onClick={playTrailer} className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-full font-heading font-semibold cursor-pointer transition-all duration-400 hover:-translate-y-0.5">
                  <i className="fa-solid fa-play" /> Watch Trailer
                </button>
                <button
                  onClick={() => toggleWatchlist(movie.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-heading font-semibold cursor-pointer transition-all duration-400 hover:-translate-y-0.5 ${
                    isWatchlisted
                      ? 'bg-white/[0.06] text-[#f3f4f6] border border-white/10 backdrop-blur-md'
                      : 'btn-primary'
                  }`}
                >
                  <i className={`fa-${isWatchlisted ? 'solid' : 'regular'} fa-bookmark`} />
                  {isWatchlisted ? 'Remove Watchlist' : 'Add to Watchlist'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 md:gap-10">
            <div>
              <div className="mb-8">
                <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-align-left text-imdb" /> Synopsis
                </h3>
                <p className="text-base text-[#9ca3af] leading-relaxed">{movie.synopsis}</p>
              </div>

              <div className="mb-8">
                <div className="flex flex-col gap-2 text-base">
                  <p><strong>Director:</strong> <span className="text-[#9ca3af]">{movie.director}</span></p>
                  <p><strong>Writers:</strong> <span className="text-[#9ca3af]">{movie.writers}</span></p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-users text-imdb" /> Cast & Characters
                </h3>
                {movie.cast && movie.cast.length > 0 ? (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3">
                    {movie.cast.map((actor, i) => (
                      <div key={i} className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-2 flex flex-col items-center text-center transition-all duration-200 hover:bg-white/[0.06] hover:border-white/20">
                        <div className="w-[60px] h-[60px] rounded-full overflow-hidden mb-2 bg-white/[0.05]">
                          <img
                            src={actor.img}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop' }}
                          />
                        </div>
                        <div className="text-sm font-semibold truncate w-full">{actor.name}</div>
                        <div className="text-xs text-[#9ca3af] truncate w-full">{actor.character}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#9ca3af]">Cast details unavailable.</p>
                )}
              </div>
            </div>

            <div>
              <div className="mb-8">
                <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-film text-imdb" /> Official Trailer
                </h3>
                <div className="w-full aspect-video rounded-xl overflow-hidden">
                  {playing ? (
                    <iframe
                      src={`${movie.trailerUrl}?autoplay=1`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div onClick={playTrailer} className="w-full h-full relative cursor-pointer group">
                      <img
                        src={movie.backdrop}
                        alt=""
                        className="w-full h-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-[2] bg-black/30 transition-all duration-200 group-hover:bg-black/50">
                        <i className="fa-solid fa-circle-play text-5xl md:text-6xl text-imdb shadow-[0_0_15px_rgba(245,197,24,0.4)] transition-all duration-200 group-hover:scale-110" />
                        <span className="text-sm">Click to Play Trailer</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-heading text-lg font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-comments text-imdb" /> User Reviews
                </h3>
                <ReviewForm movieId={movie.id} />
                <ReviewList movieId={movie.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
