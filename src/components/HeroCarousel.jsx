import { useState, useEffect, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { movieDatabase } from '../data/movies'

export default function HeroCarousel() {
  const { watchlist, toggleWatchlist, openMovieDetails } = useApp()
  const [active, setActive] = useState(0)
  const featured = movieDatabase.slice(0, 3)

  const goTo = useCallback((index) => {
    setActive(((index % featured.length) + featured.length) % featured.length)
  }, [featured.length])

  useEffect(() => {
    const id = setInterval(() => goTo(active + 1), 6000)
    return () => clearInterval(id)
  }, [active, goTo])

  const movie = featured[active]

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden z-10">
      <div
        className="flex h-full transition-transform duration-[0.8s] cubic-bezier(0.16,1,0.3,1)"
        style={{ transform: `translateX(-${active * 100}%)`, width: `${featured.length * 100}%` }}
      >
        {featured.map((m, i) => (
          <div key={m.id} className="min-w-full h-full relative flex items-end">
            <div
              className="absolute inset-0 bg-cover bg-[center_20%] z-[1]"
              style={{ backgroundImage: `url(${m.backdrop})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080f] via-[rgba(7,8,15,0.5)] to-transparent z-[2]" />
            <div className="absolute left-0 top-0 w-2/5 h-full bg-gradient-to-r from-[rgba(7,8,15,0.8)] to-transparent z-[2]" />

            <div
              className={`relative z-[3] px-8 md:px-16 pb-16 md:pb-24 max-w-[800px] w-full mx-auto ${
                i === active
                  ? 'opacity-100 translate-y-0 transition-all duration-[0.8s] delay-[0.3s] cubic-bezier(0.16,1,0.3,1)'
                  : 'opacity-0 translate-y-5'
              }`}
              style={{ marginLeft: i > 0 ? `-${100 * i}%` : 'auto' }}
            >
              <span className="inline-block bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-imdb">
                Featured Blockbuster
              </span>
              <h1 className="font-heading text-4xl md:text-6xl font-extrabold leading-tight my-4 text-shadow-lg">
                {m.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-[#9ca3af] mb-6 flex-wrap">
                <span className="inline-flex items-center gap-1 bg-[rgba(245,197,24,0.15)] border border-[rgba(245,197,24,0.3)] text-imdb px-2 py-0.5 rounded-lg font-bold">
                  <i className="fa-solid fa-star" /> {m.rating}
                </span>
                <span>{m.releaseYear}</span>
                <span>&bull;</span>
                <span>{m.duration}</span>
                <span>&bull;</span>
                <span className="border border-[#9ca3af] px-1.5 py-0.5 rounded text-xs font-semibold">{m.contentRating}</span>
              </div>
              <p className="text-base md:text-lg text-[#9ca3af] leading-relaxed mb-8 line-clamp-3">
                {m.synopsis}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => openMovieDetails(m.id)}
                  className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-full font-heading font-semibold cursor-pointer transition-all duration-400 hover:-translate-y-0.5"
                >
                  <i className="fa-solid fa-circle-info" /> More Details
                </button>
                <button
                  onClick={() => toggleWatchlist(m.id)}
                  className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-full font-heading font-semibold cursor-pointer transition-all duration-400 hover:-translate-y-0.5"
                >
                  <i className={`fa-${watchlist.includes(m.id) ? 'solid' : 'regular'} fa-bookmark`} />
                  {watchlist.includes(m.id) ? 'In Watchlist' : 'Add Watchlist'}
                </button>
              </div>
            </div>

            {i !== active && (
              <div
                className="relative z-[3] px-8 md:px-16 pb-16 md:pb-24 max-w-[800px] w-full mx-auto opacity-0"
                style={{ marginLeft: i === 0 ? '0' : undefined }}
              />
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-20 w-[50px] h-[50px] rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 text-[#f3f4f6] flex items-center justify-center cursor-pointer text-lg transition-all duration-200 hover:bg-imdb hover:text-dark hover:border-imdb hover:shadow-glow"
      >
        <i className="fa-solid fa-chevron-left" />
      </button>
      <button
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-20 w-[50px] h-[50px] rounded-full bg-white/[0.05] backdrop-blur-md border border-white/10 text-[#f3f4f6] flex items-center justify-center cursor-pointer text-lg transition-all duration-200 hover:bg-imdb hover:text-dark hover:border-imdb hover:shadow-glow"
      >
        <i className="fa-solid fa-chevron-right" />
      </button>

      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1 rounded-full cursor-pointer transition-all duration-200 border-none ${
              i === active ? 'w-10 bg-imdb' : 'w-[25px] bg-white/20'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
