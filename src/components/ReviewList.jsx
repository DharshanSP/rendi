import { useApp } from '../context/AppContext'

export default function ReviewList({ movieId }) {
  const { userReviews } = useApp()
  const reviews = userReviews[movieId] || []

  if (reviews.length === 0) {
    return (
      <p className="text-[#9ca3af] text-center py-8">
        No reviews yet. Be the first to share your thoughts!
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
      {reviews.map((review, i) => (
        <div
          key={i}
          className="bg-white/[0.02] border border-white/[0.04] p-4 rounded-xl"
        >
          <div className="flex justify-between mb-1 text-sm">
            <span className="font-semibold text-imdb">
              <i className="fa-solid fa-user-circle" /> {review.username}
            </span>
            <span className="text-[#9ca3af]">{review.date}</span>
          </div>
          <p className="text-sm text-[#9ca3af] leading-relaxed">{review.content}</p>
        </div>
      ))}
    </div>
  )
}
