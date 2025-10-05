import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'

// Lucide React Icons (inline SVGs)
const StarIcon = ({ size = 20, filled = false, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const EditIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

const TrashIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3,6 5,6 21,6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
)

const UserIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const CalendarIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const BookIcon = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const MessageCircleIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

const ChevronRightIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9,18 15,12 9,6" />
  </svg>
)

const AlertTriangleIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
)

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

// Genre color mapping (consistent with BookCard)
const getGenreColor = (genre) => {
  const genreColors = {
    'fiction': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    'non-fiction': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    'mystery': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    'romance': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    'sci-fi': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
    'science fiction': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
    'biography': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    'fantasy': 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300',
    'thriller': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    'history': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
    'default': 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
  }
  
  const normalizedGenre = genre?.toLowerCase() || 'default'
  return genreColors[normalizedGenre] || genreColors.default
}

const getGenreGradient = (genre) => {
  const genreGradients = {
    'fiction': 'from-blue-500 to-blue-700',
    'non-fiction': 'from-green-500 to-green-700',
    'mystery': 'from-purple-500 to-purple-700',
    'romance': 'from-pink-500 to-pink-700',
    'sci-fi': 'from-indigo-500 to-indigo-700',
    'science fiction': 'from-indigo-500 to-indigo-700',
    'biography': 'from-orange-500 to-orange-700',
    'fantasy': 'from-violet-500 to-violet-700',
    'thriller': 'from-red-500 to-red-700',
    'history': 'from-amber-500 to-amber-700',
    'default': 'from-gray-500 to-gray-700'
  }
  
  const normalizedGenre = genre?.toLowerCase() || 'default'
  return genreGradients[normalizedGenre] || genreGradients.default
}

// Interactive Star Rating Component
function StarRating({ rating = 0, onRatingChange, size = 24, interactive = false, className = "" }) {
  const [hoverRating, setHoverRating] = useState(0)
  
  const handleClick = (value) => {
    if (interactive && onRatingChange) {
      onRatingChange(value)
    }
  }
  
  const handleMouseEnter = (value) => {
    if (interactive) {
      setHoverRating(value)
    }
  }
  
  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0)
    }
  }
  
  const displayRating = interactive ? (hoverRating || rating) : rating
  
  return (
    <div className={`flex gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => handleClick(value)}
          onMouseEnter={() => handleMouseEnter(value)}
          onMouseLeave={handleMouseLeave}
          disabled={!interactive}
          className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform duration-150' : 'cursor-default'}`}
        >
          <StarIcon
            size={size}
            filled={value <= displayRating}
            className={value <= displayRating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'}
          />
        </button>
      ))}
    </div>
  )
}

// Rating Distribution Component
function RatingDistribution({ reviews = [] }) {
  const distribution = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    reviews.forEach(review => {
      counts[Math.floor(review.rating)] = (counts[Math.floor(review.rating)] || 0) + 1
    })
    
    const total = reviews.length
    return Object.entries(counts).map(([stars, count]) => ({
      stars: parseInt(stars),
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    })).reverse() // 5 stars first
  }, [reviews])
  
  const colors = ['bg-green-500', 'bg-lime-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-500']
  
  return (
    <div className="space-y-2">
      {distribution.map(({ stars, count, percentage }, index) => (
        <div key={stars} className="flex items-center gap-3">
          <div className="flex items-center gap-1 w-12">
            <span className="text-sm font-medium">{stars}</span>
            <StarIcon size={12} filled className="text-yellow-500" />
          </div>
          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full ${colors[index]} transition-all duration-500`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-sm text-secondary w-8 text-right">{count}</span>
        </div>
      ))}
    </div>
  )
}

// User Avatar Component
function UserAvatar({ user, size = 32 }) {
  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || '?'
  }
  
  return (
    <div 
      className="rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-semibold flex-shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {getInitials(user?.name || user?.username)}
    </div>
  )
}

// Review Card Component
function ReviewCard({ review, currentUser, onEdit, onDelete, className = "" }) {
  const [showFullText, setShowFullText] = useState(false)
  const isOwner = currentUser && review.userId && (currentUser._id === review.userId._id || currentUser._id === review.userId || currentUser.id === review.userId._id || currentUser.id === review.userId)
  const reviewText = review.reviewText || review.text || ''
  const shouldTruncate = reviewText.length > 300
  
  const displayText = shouldTruncate && !showFullText 
    ? reviewText.slice(0, 300) + '...' 
    : reviewText
  
  const formatDate = (date) => {
    if (!date) return 'Unknown date'
    const reviewDate = new Date(date)
    const now = new Date()
    const diffTime = Math.abs(now - reviewDate)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`
    return `${Math.ceil(diffDays / 365)} years ago`
  }
  
  return (
    <div className={`card p-6 hover-lift animate-fade-in ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <UserAvatar user={review.userId} size={40} />
          <div>
            <h4 className="font-medium text-primary">
              {review.userId?.name || review.userId?.username || 'Anonymous'}
            </h4>
            <p className="text-sm text-secondary">
              {formatDate(review.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StarRating rating={review.rating} size={16} />
          {isOwner && (
            <div className="flex gap-1 ml-2">
              <button
                onClick={() => onEdit(review)}
                className="p-1.5 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors duration-200"
                title="Edit review"
              >
                <EditIcon size={14} />
              </button>
              <button
                onClick={() => onDelete(review)}
                className="p-1.5 rounded-lg text-secondary hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                title="Delete review"
              >
                <TrashIcon size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
      
      {reviewText && (
        <div>
          <p className="text-secondary leading-relaxed whitespace-pre-wrap">
            {displayText}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setShowFullText(!showFullText)}
              className="text-primary-start hover:text-primary-end text-sm font-medium mt-2"
            >
              {showFullText ? 'Read Less' : 'Read More'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// Confirmation Modal Component
function ConfirmationModal({ isOpen, onClose, onConfirm, title, message, confirmText = "Confirm", isDestructive = false }) {
  if (!isOpen) return null
  
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={onClose} />
      
      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="glass rounded-2xl p-6 w-full max-w-md animate-scale-in">
          <div className="text-center">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
              isDestructive ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
            }`}>
              <AlertTriangleIcon />
            </div>
            <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
            <p className="text-secondary mb-6">{message}</p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-color rounded-lg text-secondary hover:bg-surface-hover transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isDestructive 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'btn-primary'
              }`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

// Add/Edit Review Modal
function ReviewModal({ isOpen, onClose, onSubmit, initialReview = null, isLoading = false }) {
  const [rating, setRating] = useState(initialReview?.rating || 0)
  const [text, setText] = useState(initialReview?.reviewText || initialReview?.text || '')
  const [error, setError] = useState('')
  
  const isEdit = Boolean(initialReview)
  const charCount = text.length
  const isValid = rating > 0 && charCount >= 10 && charCount <= 500
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isValid) {
      setError('Please provide a rating and review text (10-500 characters)')
      return
    }
    
    try {
      await onSubmit({ rating, text })
      onClose()
    } catch (err) {
      setError(err.message || 'Failed to submit review')
    }
  }
  
  if (!isOpen) return null
  
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={onClose} />
      
      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="glass rounded-2xl p-6 w-full max-w-lg animate-scale-in">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-primary">
              {isEdit ? 'Edit Review' : 'Write a Review'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors duration-200"
            >
              <XIcon />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Rating *
              </label>
              <StarRating
                rating={rating}
                onRatingChange={setRating}
                interactive
                size={32}
                className="justify-center"
              />
            </div>
            
            {/* Review Text */}
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Review *
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share your thoughts about this book..."
                rows={4}
                className="w-full px-3 py-2 bg-surface border border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-start transition-colors duration-200 resize-none"
              />
              <div className="flex justify-between items-center mt-2">
                <span className={`text-sm ${
                  charCount < 10 ? 'text-red-500' : charCount > 500 ? 'text-red-500' : 'text-secondary'
                }`}>
                  {charCount}/500 characters (minimum 10)
                </span>
              </div>
            </div>
            
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-color rounded-lg text-secondary hover:bg-surface-hover transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isValid || isLoading}
                className="flex-1 btn-primary px-4 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Saving...' : isEdit ? 'Update' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

// Main BookDetails Component
export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated, api } = useAuth()
  
  // State
  const [book, setBook] = useState(null)
  const [reviews, setReviews] = useState([])
  const [averageRating, setAverageRating] = useState(0)
  const [reviewCount, setReviewCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandDescription, setExpandDescription] = useState(false)
  const [sortBy, setSortBy] = useState('recent')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [editingReview, setEditingReview] = useState(null)
  const [reviewLoading, setReviewLoading] = useState(false)
  
  // Load book data
  useEffect(() => {
    if (id) {
      loadBookData()
    }
  }, [id])
  
  const loadBookData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Fetch book details (supports both wrapped and direct book payloads)
      const bookResponse = await axios.get(`/api/books/${id}`)
      setBook(bookResponse.data?.book || bookResponse.data)
      
      // Fetch reviews
      const reviewsResponse = await axios.get(`/api/reviews/book/${id}`)
      setReviews(reviewsResponse.data.items || reviewsResponse.data || [])
      
      // Fetch average rating
      try {
        const avgResponse = await axios.get(`/api/reviews/book/${id}/average`)
        setAverageRating(avgResponse.data.avgRating || 0)
        setReviewCount(avgResponse.data.count || 0)
      } catch {
        setAverageRating(0)
        setReviewCount(0)
      }
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load book details')
    } finally {
      setLoading(false)
    }
  }
  
  // Check if current user is book owner
  const isBookOwner = book && user && (book.addedBy?._id === user._id || book.addedBy?._id === user.id || book.addedBy === user._id || book.addedBy === user.id)
  
  // Check if current user has reviewed this book
  const currentUserReview = reviews.find(review => 
    review.userId?._id === user?._id || review.userId?._id === user?.id || review.userId === user?._id || review.userId === user?.id
  )
  
  // Sort reviews
  const sortedReviews = useMemo(() => {
    const sorted = [...reviews]
    switch (sortBy) {
      case 'rating':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      default: // recent
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  }, [reviews, sortBy])
  
  // Handlers
  const handleDeleteBook = async () => {
    try {
      await api.delete(`/books/${id}`)
      toast.success('Book deleted')
      navigate('/books')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete book')
      toast.error(err.response?.data?.message || 'Failed to delete book')
    }
    setShowDeleteModal(false)
  }
  
  const handleSubmitReview = async (reviewData) => {
    try {
      setReviewLoading(true)
      
      if (editingReview) {
        // Update existing review
        await api.put(`/reviews/${editingReview._id}`, {
          rating: reviewData.rating,
          reviewText: reviewData.text
        })
        toast.success('Review updated')
      } else {
        // Create new review
        await api.post('/reviews', {
          bookId: id,
          rating: reviewData.rating,
          reviewText: reviewData.text
        })
        toast.success('Review added')
      }
      
      // Reload data
      await loadBookData()
      setEditingReview(null)
      setShowReviewModal(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review')
      throw new Error(err.response?.data?.message || 'Failed to submit review')
    } finally {
      setReviewLoading(false)
    }
  }
  
  const handleEditReview = (review) => {
    setEditingReview(review)
    setShowReviewModal(true)
  }
  
  const handleDeleteReview = async (review) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await api.delete(`/reviews/${review._id}`)
        await loadBookData()
        toast.success('Review deleted')
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete review')
        toast.error(err.response?.data?.message || 'Failed to delete review')
      }
    }
  }
  
  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
            <BookIcon className="text-white" />
          </div>
          <p className="text-secondary">Loading book details...</p>
        </div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={loadBookData}
            className="btn-primary px-6 py-3 rounded-xl font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }
  
  if (!book) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-primary mb-4">Book not found</p>
          <Link to="/books" className="btn-primary px-6 py-3 rounded-xl font-semibold">
            Back to Books
          </Link>
        </div>
      </div>
    )
  }
  
  const description = book.description || ''
  const shouldTruncateDescription = description.length > 200
  const displayDescription = shouldTruncateDescription && !expandDescription
    ? description.slice(0, 200) + '...'
    : description
  
  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8 animate-fade-in">
          <Link to="/" className="text-secondary hover:text-primary transition-colors duration-200">
            Home
          </Link>
          <ChevronRightIcon size={14} className="text-secondary" />
          <Link to="/books" className="text-secondary hover:text-primary transition-colors duration-200">
            Books
          </Link>
          <ChevronRightIcon size={14} className="text-secondary" />
          <span className="text-primary font-medium line-clamp-1">{book.title}</span>
        </nav>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Book Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Book Cover */}
            <div className="animate-fade-in">
              <div className={`w-full max-w-sm mx-auto lg:mx-0 h-96 rounded-2xl shadow-lg overflow-hidden bg-gradient-to-br ${getGenreGradient(book.genre)} flex items-center justify-center`}>
                <BookIcon size={80} className="text-white/80" />
              </div>
            </div>
            
            {/* Book Metadata */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-3xl font-bold text-primary mb-4 leading-tight">
                {book.title}
              </h1>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <UserIcon className="text-secondary" />
                  <span className="text-lg text-secondary">by {book.author}</span>
                </div>
                
                {description && (
                  <div>
                    <p className="text-secondary leading-relaxed whitespace-pre-wrap">
                      {displayDescription}
                    </p>
                    {shouldTruncateDescription && (
                      <button
                        onClick={() => setExpandDescription(!expandDescription)}
                        className="text-primary-start hover:text-primary-end font-medium mt-2"
                      >
                        {expandDescription ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </div>
                )}
                
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getGenreColor(book.genre)}`}>
                    {book.genre}
                  </span>
                  {book.publishedYear && (
                    <div className="flex items-center gap-1 text-secondary">
                      <CalendarIcon size={14} />
                      <span className="text-sm">{book.publishedYear}</span>
                    </div>
                  )}
                </div>
                
                {book.addedBy && (
                  <div className="flex items-center gap-3 pt-2 border-t border-color">
                    <UserAvatar user={book.addedBy} size={24} />
                    <div className="text-sm">
                      <span className="text-secondary">Added by </span>
                      <span className="font-medium text-primary">
                        {book.addedBy.name || book.addedBy.username}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Average Rating */}
            <div className="card p-6 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="mb-4">
                <div className="text-4xl font-bold text-primary mb-2">
                  {averageRating > 0 ? averageRating.toFixed(1) : 'No rating'}
                </div>
                <StarRating rating={averageRating} size={24} className="justify-center mb-2" />
                <p className="text-secondary">
                  Based on {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
                </p>
              </div>
              
              {reviews.length > 0 && (
                <div>
                  <h3 className="font-semibold text-primary mb-3">Rating Distribution</h3>
                  <RatingDistribution reviews={reviews} />
                </div>
              )}
            </div>
            
            {/* Action Buttons for Book Owner */}
            {isBookOwner && (
              <div className="flex gap-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Link
                  to={`/books/${id}/edit`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-color rounded-xl text-secondary hover:text-primary hover:bg-surface-hover transition-all duration-200"
                >
                  <EditIcon />
                  Edit Book
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-red-500 text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                >
                  <TrashIcon />
                  Delete
                </button>
              </div>
            )}
          </div>
          
          {/* Right Column - Reviews */}
          <div className="lg:col-span-2 space-y-6">
            {/* Reviews Header */}
            <div className="flex items-center justify-between animate-fade-in">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <MessageCircleIcon />
                Reviews ({reviewCount})
              </h2>
              
              {reviews.length > 0 && (
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-surface border border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-start transition-colors duration-200"
                >
                  <option value="recent">Most Recent</option>
                  <option value="rating">Highest Rated</option>
                  <option value="oldest">Oldest First</option>
                </select>
              )}
            </div>
            
            {/* Add Review Card */}
            {isAuthenticated && !currentUserReview && (
              <div className="card p-6 animate-slide-up">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-primary">Write a Review</h3>
                </div>
                <p className="text-secondary mb-4">
                  Share your thoughts about this book with other readers.
                </p>
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="btn-primary px-6 py-3 rounded-xl font-semibold"
                >
                  Write Review
                </button>
              </div>
            )}
            
            {/* Reviews List */}
            {sortedReviews.length > 0 ? (
              <div className="space-y-4">
                {sortedReviews.map((review, index) => (
                  <ReviewCard
                    key={review._id || index}
                    review={review}
                    currentUser={user}
                    onEdit={handleEditReview}
                    onDelete={handleDeleteReview}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-20 h-20 mx-auto mb-4 opacity-50">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center">
                    <MessageCircleIcon size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">No reviews yet</h3>
                <p className="text-secondary mb-4">
                  Be the first to share your thoughts about this book!
                </p>
                {isAuthenticated && (
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="btn-primary px-6 py-3 rounded-xl font-semibold"
                  >
                    Write First Review
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Delete Book Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteBook}
        title="Delete Book"
        message={`Are you sure you want to delete "${book?.title}"? This action cannot be undone and will also delete all reviews.`}
        confirmText="Delete"
        isDestructive
      />
      
      {/* Review Modal */}
      <ReviewModal
        isOpen={showReviewModal}
        onClose={() => {
          setShowReviewModal(false)
          setEditingReview(null)
        }}
        onSubmit={handleSubmitReview}
        initialReview={editingReview}
        isLoading={reviewLoading}
      />
    </div>
  )
}


