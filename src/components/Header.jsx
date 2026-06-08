import { useRef } from 'react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const { watchlist, searchQuery, performSearch, closeSearch } = useApp()
  const inputRef = useRef(null)

  const handleInput = (e) => {
    performSearch(e.target.value)
  }

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = ''
    closeSearch()
  }

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[1400px] h-[70px] z-50 bg-[rgba(10,11,20,0.65)] backdrop-blur-xl border border-white/10 rounded-[50px] shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-400">
      <div className="flex items-center justify-between h-full px-6">
        <button onClick={closeSearch} className="flex items-center cursor-pointer bg-transparent border-none">
          <span className="bg-imdb text-dark px-[0.1rem] py-[0.1rem] rounded-lg mr-[2px] shadow-[0_0_15px_rgba(245,197,24,0.3)] text-2xl font-extrabold font-heading tracking-tight leading-none">
            r
          </span>
          <span className="text-[#f3f4f6] text-2xl font-extrabold font-heading tracking-tight leading-none">
            endi
          </span>
        </button>

        <nav className="hidden md:flex gap-6">
          <button
            onClick={closeSearch}
            className="text-[#9ca3af] no-underline text-sm font-medium flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 hover:text-[#f3f4f6] hover:bg-white/5 border border-transparent"
          >
            <i className="fa-solid fa-house" /> Home
          </button>
          <a
            href="#trending-section"
            onClick={closeSearch}
            className="text-[#9ca3af] no-underline text-sm font-medium flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 hover:text-[#f3f4f6] hover:bg-white/5"
          >
            <i className="fa-solid fa-fire" /> Trending
          </a>
          <a
            href="#watchlist-section"
            onClick={closeSearch}
            className="text-[#9ca3af] no-underline text-sm font-medium flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 hover:text-[#f3f4f6] hover:bg-white/5 relative"
          >
            <i className="fa-solid fa-bookmark" /> Watchlist
            {watchlist.length > 0 && (
              <span className="bg-imdb text-dark text-xs font-bold px-[0.15rem] py-[0.05rem] rounded-full ml-0.5">
                {watchlist.length}
              </span>
            )}
          </a>
        </nav>

        <div className="glass-input flex items-center w-[200px] md:w-[320px] h-[42px] px-4">
          <i className="fa-solid fa-magnifying-glass text-[#9ca3af] mr-2 text-sm" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search movies, TV shows, cast..."
            defaultValue={searchQuery}
            onInput={handleInput}
            className="bg-transparent border-none outline-none text-[#f3f4f6] font-body text-sm w-full placeholder:text-[#9ca3af] placeholder:opacity-60"
          />
          {searchQuery && (
            <button onClick={handleClear} className="bg-transparent border-none text-[#9ca3af] cursor-pointer p-0.5 hover:text-[#f3f4f6]">
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="w-[38px] h-[38px] rounded-full overflow-hidden border-2 border-white/20">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-heading font-medium text-sm text-[#9ca3af]">Guest</span>
        </div>
      </div>
    </header>
  )
}
