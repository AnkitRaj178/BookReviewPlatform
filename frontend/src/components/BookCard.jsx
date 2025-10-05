import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Lucide React Icons (inline SVGs)
const BookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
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

const StarIcon = ({ size = 16, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const BookmarkIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
)

const BookmarkFilledIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
)

// StarRating component for reusability
function StarRating({ rating = 0, maxRating = 5, size = 16, showNumber = true }) {
  const stars = []
  
  for (let i = 1; i <= maxRating; i++) {
    stars.push(
      <StarIcon
        key={i}
        size={size}
        filled={i <= rating}
        className={i <= rating ? "text-yellow-500" : "text-gray-300 dark:text-gray-600"}
      />
    )
  }
  
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {stars}
      </div>
      {showNumber && (
        <span className="text-sm text-secondary ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}

// Genre color mapping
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

// Get gradient background for book cover based on genre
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


// User avatar component
function UserAvatar({ user, size = 20 }) {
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
      className="rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {getInitials(user?.name || user?.username)}
    </div>
  )
}

// Main BookCard component
export default function BookCard({ book, onBookmark, onDelete }) {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  
  if (!book) {
    return null
  }
  
  const {
    _id,
    title = 'Untitled',
    author = 'Unknown Author',
    description = '',
    genre = 'Fiction',
    publishedYear,
    averageRating = 0,
    reviewCount = 0,
    addedBy
  } = book
  
  const handleCardClick = () => {
    if (_id) {
      navigate(`/books/${_id}`)
    }
  }
  
  const handleBookmarkClick = (e) => {
    e.stopPropagation() // Prevent card click
    setIsBookmarked(!isBookmarked)
    onBookmark?.(book, !isBookmarked)
  }
  
  const truncateTitle = (text, maxLength = 60) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }
  
  const isOwner = isAuthenticated && (
    (addedBy?._id && (addedBy._id === user?._id || addedBy._id === user?.id)) ||
    (addedBy && (addedBy === user?._id || addedBy === user?.id))
  )

  return (
    <div
      className="glass rounded-xl xs:rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.02] hover:-translate-y-1 group"
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Book Cover */}
      <div className="relative h-40 xs:h-48 md:h-60 overflow-hidden">
        <div className={`w-full h-full bg-gradient-to-br ${getGenreGradient(genre)} flex items-center justify-center relative`}>
          <>
            <BookIcon size={32} className="text-white/80 xs:hidden" />
            <BookIcon size={40} className="text-white/80 hidden xs:block md:hidden" />
            <BookIcon size={48} className="text-white/80 hidden md:block" />
          </>
          
          {/* Hover overlay */}
          <div className={`absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-white font-semibold text-sm xs:text-base md:text-lg">View Details</span>
          </div>
          
          {/* Bookmark button */}
          {onBookmark && (
            <button
              onClick={handleBookmarkClick}
              className="absolute top-2 right-2 xs:top-3 xs:right-3 p-1.5 xs:p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors duration-200"
              title={isBookmarked ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isBookmarked ? (
                <>
                  <BookmarkFilledIcon size={14} className="text-white xs:hidden" />
                  <BookmarkFilledIcon size={16} className="text-white hidden xs:block" />
                </>
              ) : (
                <>
                  <BookmarkIcon size={14} className="text-white xs:hidden" />
                  <BookmarkIcon size={16} className="text-white hidden xs:block" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-3 xs:p-4">
        {/* Title */}
        <h3 className="text-sm xs:text-base md:text-lg font-bold text-primary mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200 leading-tight">
          {truncateTitle(title, 45)}
        </h3>
        
        {/* Author */}
        <div className="flex items-center gap-1.5 xs:gap-2 mb-2 xs:mb-3">
          <>
            <UserIcon size={12} className="text-secondary xs:hidden" />
            <UserIcon size={14} className="text-secondary hidden xs:block" />
          </>
          <span className="text-xs xs:text-sm text-secondary font-medium truncate">{author}</span>
        </div>
        
        {/* Genre and Year */}
        <div className="flex items-center justify-between mb-3 xs:mb-4 gap-2">
          <span className={`px-2 py-0.5 xs:py-1 rounded-full text-xs font-medium ${getGenreColor(genre)} truncate flex-shrink-0`}>
            {genre}
          </span>
          {publishedYear && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <>
                <CalendarIcon size={10} className="text-secondary xs:hidden" />
                <CalendarIcon size={12} className="text-secondary hidden xs:block" />
              </>
              <span className="text-xs text-secondary">{publishedYear}</span>
            </div>
          )}
        </div>
        
        {/* Description Preview */}
        {description && (
          <p className="text-xs xs:text-sm text-secondary mb-3 xs:mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}
        
        {/* Footer */}
        <div className="pt-2 xs:pt-3 border-t border-color/50 flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:justify-between">
          {/* Rating and Reviews */}
          <div className="flex items-center gap-2 xs:gap-3 min-w-0 flex-1">
            <>
              <StarRating rating={averageRating} size={12} showNumber={false} className="xs:hidden" />
              <StarRating rating={averageRating} size={14} showNumber={false} className="hidden xs:block" />
            </>
            <span className="text-xs text-secondary whitespace-nowrap">
              {averageRating > 0 ? `${averageRating.toFixed(1)}` : 'No rating'}
            </span>
            <span className="text-xs text-secondary truncate">
              ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
            </span>
          </div>
          {/* Owner actions */}
          {isOwner && (
            <div className="flex items-center gap-1 xs:gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
              <Link
                to={`/books/${_id}/edit`}
                className="px-3 py-1.5 text-xs border border-color rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors duration-200 text-center inline-flex items-center justify-center min-w-[50px]"
              >
                Edit
              </Link>
              {onDelete && (
                <button
                  onClick={() => onDelete(book)}
                  className="px-3 py-1.5 text-xs border border-red-500 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 text-center inline-flex items-center justify-center min-w-[50px]"
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
        
        {/* Added by */}
        {addedBy && (
          <div className="mt-2 xs:mt-3 pt-2 border-t border-color/30">
            <div className="flex items-center gap-1.5 xs:gap-2">
              <>
                <UserAvatar user={addedBy} size={14} className="xs:hidden" />
                <UserAvatar user={addedBy} size={16} className="hidden xs:block" />
              </>
              <span className="text-xs text-secondary truncate">
                Added by {addedBy.name || addedBy.username || 'Unknown'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Export StarRating for reuse in other components
export { StarRating }