export default function Footer() {
  return (
    <footer className="bg-[rgba(8,9,15,0.85)] backdrop-blur-md border-t border-white/10 pt-16 pb-8 mt-20 relative z-10">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          <div className="max-w-[450px]">
            <span className="bg-imdb text-dark px-1 rounded-lg mr-0.5 shadow-[0_0_15px_rgba(245,197,24,0.3)] text-3xl font-extrabold font-heading">
              r
            </span>
            <span className="text-[#f3f4f6] text-3xl font-extrabold font-heading">endi</span>
            <p className="text-[#9ca3af] mt-4 text-sm">
              An immersive cinematic portal built with premium Glassmorphism design principles. Discover, track, and review your favorite stories.
            </p>
          </div>

          <nav className="flex gap-10" aria-label="Footer navigation">
            <div className="flex flex-col gap-3">
              <h4 className="font-heading text-[#f3f4f6] font-semibold mb-1">Explore</h4>
              <button onClick={() => document.getElementById('trending-section')?.scrollIntoView({ behavior: 'smooth' })} className="text-[#9ca3af] bg-transparent border-none text-left text-sm cursor-pointer transition-all duration-200 hover:text-imdb">Movies</button>
              <button onClick={() => document.getElementById('tv-shows-section')?.scrollIntoView({ behavior: 'smooth' })} className="text-[#9ca3af] bg-transparent border-none text-left text-sm cursor-pointer transition-all duration-200 hover:text-imdb">TV Shows</button>
              <button onClick={() => document.getElementById('top-rated-section')?.scrollIntoView({ behavior: 'smooth' })} className="text-[#9ca3af] bg-transparent border-none text-left text-sm cursor-pointer transition-all duration-200 hover:text-imdb">Top Rated</button>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-heading text-[#f3f4f6] font-semibold mb-1">Features</h4>
              <a href="#watchlist-section" className="text-[#9ca3af] no-underline text-sm transition-all duration-200 hover:text-imdb">Watchlist</a>
              <a href="#top-rated-section" className="text-[#9ca3af] no-underline text-sm transition-all duration-200 hover:text-imdb">Community Reviews</a>
              <button onClick={() => document.getElementById('trending-section')?.scrollIntoView({ behavior: 'smooth' })} className="text-[#9ca3af] bg-transparent border-none text-left text-sm cursor-pointer transition-all duration-200 hover:text-imdb">Trailers</button>
            </div>
          </nav>
        </div>

        <div className="text-center border-t border-white/[0.05] pt-6 text-sm text-[#9ca3af]">
          &copy; 2026 rendi. Designed with visual excellence &amp; frosted-glass aesthetics. Built with React + Tailwind CSS.
        </div>
      </div>
    </footer>
  )
}
