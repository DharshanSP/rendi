import { createContext, useContext, useState, useEffect } from 'react'
import { movieDatabase } from '../data/movies'

const AppContext = createContext(null)

const defaultReviews = {
  'dune-2': [
    { username: 'Cinephile99', date: 'May 10, 2026', content: 'Denis Villeneuve has outdone himself. The sound design and cinematography are unmatched!' },
    { username: 'Rebecca_F', date: 'May 22, 2026', content: 'Absolutely breathtaking adaptation. Timothée and Zendaya share powerful chemistry.' },
  ],
  'oppenheimer': [
    { username: 'NolanFanatic', date: 'June 02, 2025', content: 'A masterpiece in tension and sound design. Cillian Murphy\'s performance is legendary.' },
  ],
}

export function AppProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => JSON.parse(localStorage.getItem('rendi_watchlist')) || [])
  const [userReviews, setUserReviews] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('rendi_reviews'))
    if (stored && Object.keys(stored).length > 0) return stored
    return { ...defaultReviews }
  })
  const [userRatings, setUserRatings] = useState(() => JSON.parse(localStorage.getItem('rendi_ratings')) || {})
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMovieId, setSelectedMovieId] = useState(null)
  const [view, setView] = useState('home')

  useEffect(() => {
    localStorage.setItem('rendi_watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  useEffect(() => {
    localStorage.setItem('rendi_reviews', JSON.stringify(userReviews))
  }, [userReviews])

  useEffect(() => {
    localStorage.setItem('rendi_ratings', JSON.stringify(userRatings))
  }, [userRatings])

  const toggleWatchlist = (movieId) => {
    setWatchlist((prev) =>
      prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]
    )
  }

  const submitRating = (movieId, rating) => {
    setUserRatings((prev) => ({ ...prev, [movieId]: rating }))
  }

  const addReview = (movieId, review) => {
    setUserReviews((prev) => ({
      ...prev,
      [movieId]: [review, ...(prev[movieId] || [])],
    }))
  }

  const openMovieDetails = (movieId) => setSelectedMovieId(movieId)
  const closeMovieDetails = () => setSelectedMovieId(null)

  const performSearch = (query) => {
    setSearchQuery(query)
    setView(query.trim() ? 'search' : 'home')
  }

  const closeSearch = () => {
    setSearchQuery('')
    setView('home')
  }

  const getMovie = (id) => movieDatabase.find((m) => m.id === id)

  const searchResults = searchQuery.trim()
    ? movieDatabase.filter((movie) => {
        const q = searchQuery.toLowerCase()
        return (
          movie.title.toLowerCase().includes(q) ||
          movie.genres.some((g) => g.toLowerCase().includes(q)) ||
          movie.cast.some((a) => a.name.toLowerCase().includes(q))
        )
      })
    : []

  return (
    <AppContext.Provider
      value={{
        watchlist,
        userReviews,
        userRatings,
        searchQuery,
        selectedMovieId,
        view,
        searchResults,
        toggleWatchlist,
        submitRating,
        addReview,
        openMovieDetails,
        closeMovieDetails,
        performSearch,
        closeSearch,
        getMovie,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
