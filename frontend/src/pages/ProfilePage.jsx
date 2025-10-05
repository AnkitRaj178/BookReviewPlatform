import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import BookCard from '../components/BookCard.jsx'

// Lucide React Icons
const UserIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const EditIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

const BookOpenIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

const StarIcon = ({ size = 20, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const CalendarIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const PlusIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const SettingsIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6" />
    <path d="M17.5 7.5 16.09 8.91" />
    <path d="M7.91 16.09 6.5 17.5" />
    <path d="M12 1 9 4l3-3 3 3-3-3z" />
  </svg>
)

const ImageIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21,15 16,10 5,21" />
  </svg>
)

// Skeleton Components
function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      {/* Header Skeleton */}
      <div className="relative">
        <div className="h-48 xs:h-56 md:h-64 bg-gradient-to-r from-purple-400 to-indigo-600 rounded-3xl" />
        <div className="absolute -bottom-16 left-8">
          <div className="w-24 h-24 xs:w-32 xs:h-32 bg-gray-300 rounded-2xl" />
        </div>
      </div>
      
      <div className="pt-16 space-y-4">
        <div className="h-8 bg-gray-300 rounded w-48" />
        <div className="h-4 bg-gray-300 rounded w-64" />
      </div>
      
      {/* Stats Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-2xl p-6">
            <div className="h-6 bg-gray-300 rounded w-8 mb-2" />
            <div className="h-4 bg-gray-300 rounded w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, value, label, color }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl xs:rounded-3xl p-6 xs:p-8 border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center mb-4`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="text-2xl xs:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
        {value}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
        {label}
      </div>
    </div>
  )
}

function ProfileEditModal({ isOpen, onClose, profile, onSave }) {
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    bio: profile?.bio || '',
  })
  const [isLoading, setIsLoading] = useState(false)
  
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        bio: profile.bio || '',
      })
    }
  }, [profile])
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await onSave(formData)
      onClose()
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 xs:p-8 animate-scale-in">
        <h3 className="text-xl xs:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Edit Profile
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn-primary px-4 py-3 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const { api, user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [books, setBooks] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const fileInputRef = useRef(null)
  
  const stats = {
    books: books.length,
    reviews: reviews.length,
    avgRating: reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : '0.0',
    joinedDate: profile?.createdAt ? new Date(profile.createdAt).getFullYear() : new Date().getFullYear()
  }

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const [meRes, booksRes, reviewsRes] = await Promise.all([
        api.get('/users/me'),
        api.get('/users/me/books'),
        api.get('/users/me/reviews')
      ])
      setProfile(meRes.data)
      setBooks(booksRes.data.items || [])
      setReviews(reviewsRes.data.items || [])
    } catch (e) {
      const status = e?.response?.status
      if (status === 401) {
        navigate('/login', { replace: true })
        return
      }
      setError(e?.response?.data?.message || 'Failed to load profile data')
    } finally {
      setLoading(false)
    }
  }
  
  async function handleProfileUpdate(formData) {
    try {
      const response = await api.put('/users/me', formData)
      setProfile(response.data)
    } catch (error) {
      throw error
    }
  }
  
  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U'
  }

  useEffect(() => {
    if (!isAuthenticated) return
    loadData()
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
            <UserIcon size={40} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Please Login
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to be logged in to view your profile.
          </p>
          <Link to="/login" className="btn-primary px-6 py-3 rounded-xl font-semibold">
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 xs:px-6 py-6 xs:py-8 max-w-6xl">
        {loading ? (
          <ProfileSkeleton />
        ) : error ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-6 bg-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-500">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Failed to Load Profile
            </h3>
            <p className="text-red-500 mb-6">{error}</p>
            <button 
              onClick={loadData} 
              className="btn-primary px-6 py-3 rounded-xl font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Profile Header */}
            <div className="relative">
              {/* Cover Image */}
              <div className="h-48 xs:h-56 md:h-64 bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute bottom-4 right-4">
                  <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-colors"
                  >
                    <EditIcon size={20} />
                  </button>
                </div>
              </div>
              
              {/* Profile Avatar */}
              <div className="absolute -bottom-16 left-8">
                <div className="relative">
                  <div className="w-24 h-24 xs:w-32 xs:h-32 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl xs:text-3xl font-bold border-4 border-white dark:border-slate-900 shadow-xl">
                    {getInitials(profile?.name)}
                  </div>
                  <button 
                    className="absolute bottom-0 right-0 p-2 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon size={16} />
                  </button>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => console.log('File selected:', e.target.files[0])}
                  />
                </div>
              </div>
            </div>
            
            {/* Profile Info */}
            <div className="pt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl xs:text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {profile?.name || 'User'}
                  </h1>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {profile?.email}
                </p>
                {profile?.bio && (
                  <p className="text-gray-700 dark:text-gray-300 max-w-2xl">
                    {profile.bio}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-3 text-gray-500 dark:text-gray-400">
                  <CalendarIcon size={16} />
                  <span className="text-sm">Joined {stats.joinedDate}</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="px-6 py-3 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors font-medium inline-flex items-center gap-2"
                >
                  <EditIcon size={16} />
                  Edit Profile
                </button>
                <button className="p-3 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <SettingsIcon size={20} />
                </button>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 xs:gap-6">
              <StatCard 
                icon={BookOpenIcon} 
                value={stats.books} 
                label="Books Added" 
                color="from-blue-500 to-cyan-500" 
              />
              <StatCard 
                icon={StarIcon} 
                value={stats.reviews} 
                label="Reviews Written" 
                color="from-yellow-500 to-orange-500" 
              />
              <StatCard 
                icon={StarIcon} 
                value={stats.avgRating} 
                label="Avg Rating" 
                color="from-green-500 to-emerald-500" 
              />
              <StatCard 
                icon={CalendarIcon} 
                value={stats.joinedDate} 
                label="Member Since" 
                color="from-purple-500 to-pink-500" 
              />
            </div>
            
            {/* Navigation Tabs */}
            <div className="border-b border-gray-200 dark:border-slate-700">
              <nav className="flex space-x-8">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'books', label: `My Books (${books.length})` },
                  { id: 'reviews', label: `Reviews (${reviews.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Tab Content */}
            <div className="mt-8">
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                      Recent Activity
                    </h3>
                    <div className="space-y-4">
                      {reviews.slice(0, 3).map((review, index) => (
                        <div key={review._id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                  {review.bookId?.title || 'Unknown Book'}
                                </h4>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <StarIcon
                                      key={i}
                                      size={16}
                                      filled={i < review.rating}
                                      className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                                    />
                                  ))}
                                </div>
                              </div>
                              {review.reviewText && (
                                <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                                  {review.reviewText}
                                </p>
                              )}
                            </div>
                            <Link
                              to={`/books/${review.bookId?._id}`}
                              className="ml-4 px-4 py-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                            >
                              View
                            </Link>
                          </div>
                        </div>
                      ))}
                      
                      {reviews.length === 0 && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center">
                            <StarIcon size={24} className="text-gray-400" />
                          </div>
                          <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                            No reviews yet
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Start by reviewing your first book!
                          </p>
                          <Link
                            to="/books"
                            className="btn-primary px-6 py-3 rounded-xl font-medium"
                          >
                            Browse Books
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'books' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      My Books ({books.length})
                    </h3>
                    <Link
                      to="/add-book"
                      className="btn-primary px-4 py-2 rounded-xl font-medium inline-flex items-center gap-2"
                    >
                      <PlusIcon size={16} />
                      Add Book
                    </Link>
                  </div>
                  
                  {books.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center">
                        <BookOpenIcon size={24} className="text-gray-400" />
                      </div>
                      <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                        No books added yet
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Add your first book to start building your collection!
                      </p>
                      <Link
                        to="/add-book"
                        className="btn-primary px-6 py-3 rounded-xl font-medium"
                      >
                        Add Your First Book
                      </Link>
                    </div>
                  ) : (
                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {books.map(book => (
                        <BookCard key={book._id} book={book} />
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                    My Reviews ({reviews.length})
                  </h3>
                  
                  {reviews.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center">
                        <StarIcon size={24} className="text-gray-400" />
                      </div>
                      <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                        No reviews written yet
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Share your thoughts about books you've read!
                      </p>
                      <Link
                        to="/books"
                        className="btn-primary px-6 py-3 rounded-xl font-medium"
                      >
                        Browse Books to Review
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {reviews.map(review => (
                        <div key={review._id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-shadow">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                  {review.bookId?.title || 'Unknown Book'}
                                </h4>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <StarIcon
                                      key={i}
                                      size={18}
                                      filled={i < review.rating}
                                      className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                                    />
                                  ))}
                                  <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                                    {review.rating}/5
                                  </span>
                                </div>
                              </div>
                              {review.reviewText && (
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                  {review.reviewText}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-700">
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {review.createdAt && (
                                <>Reviewed {new Date(review.createdAt).toLocaleDateString()}</>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Link
                                to={`/books/${review.bookId?._id}`}
                                className="px-4 py-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                              >
                                View Book
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Edit Profile Modal */}
      <ProfileEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profile={profile}
        onSave={handleProfileUpdate}
      />
    </div>
  )
}


