import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ReviewForm({ movieId }) {
  const { addReview } = useApp()
  const [username, setUsername] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim() || !content.trim()) return

    addReview(movieId, {
      username: username.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      content: content.trim(),
    })

    setUsername('')
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-4 rounded-xl mb-5">
      <h4 className="font-heading text-base mb-3">Share your thoughts</h4>
      <div className="mb-3">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your Name"
          required
          className="w-full bg-white/[0.04] border border-white/10 rounded-lg text-[#f3f4f6] px-4 py-2 font-body text-sm outline-none transition-all duration-200 focus:border-white/25 focus:bg-white/[0.08]"
        />
      </div>
      <div className="mb-3">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          placeholder="Write your review..."
          required
          className="w-full bg-white/[0.04] border border-white/10 rounded-lg text-[#f3f4f6] px-4 py-2 font-body text-sm outline-none transition-all duration-200 focus:border-white/25 focus:bg-white/[0.08] resize-none"
        />
      </div>
      <button type="submit" className="btn-primary text-sm px-4 py-2 rounded-full font-heading font-semibold cursor-pointer transition-all duration-400 hover:-translate-y-0.5 border-none">
        Submit Review
      </button>
    </form>
  )
}
