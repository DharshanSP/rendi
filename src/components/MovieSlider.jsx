import { useRef } from 'react'
import MovieCard from './MovieCard'

export default function MovieSlider({ title, icon, movies, id, hideControls }) {
  const sliderRef = useRef(null)

  const scroll = (dir) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: dir * 460, behavior: 'smooth' })
    }
  }

  if (!movies || movies.length === 0) return null

  return (
    <section id={id} className="glass-panel p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-heading text-xl md:text-2xl font-bold flex items-center gap-2">
          <i className={`${icon} text-imdb`} /> {title}
        </h2>
        {!hideControls && (
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              className="w-[38px] h-[38px] rounded-full bg-white/[0.04] border border-white/10 text-[#f3f4f6] flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/[0.15] hover:border-white/30"
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              className="w-[38px] h-[38px] rounded-full bg-white/[0.04] border border-white/10 text-[#f3f4f6] flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/[0.15] hover:border-white/30"
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        )}
      </div>
      <div className="relative w-full overflow-hidden">
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4"
          style={{ scrollbarWidth: 'none' }}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  )
}
