import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function StarRating({ movieId }) {
  const { userRatings, submitRating } = useApp()
  const [hovered, setHovered] = useState(0)
  const currentRating = userRatings[movieId] || 0
  const display = hovered || currentRating

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 10 }, (_, i) => i + 1).map((star) => (
        <i
          key={star}
          className={`fa-star cursor-pointer text-lg transition-all duration-200 ${
            star <= display ? 'fa-solid text-imdb' : 'fa-regular text-[#9ca3af]'
          }`}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => submitRating(movieId, star)}
        />
      ))}
      <span className="text-sm text-[#9ca3af] ml-2">
        {currentRating > 0 ? (
          <span>
            <span className="text-imdb font-bold">{currentRating}/10</span> Rated
          </span>
        ) : (
          'Rate this'
        )}
      </span>
    </div>
  )
}
