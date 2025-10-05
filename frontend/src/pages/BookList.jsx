import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import BookCard from '../components/BookCard'
import { useAuth } from '../context/AuthContext'

// Lucide React Icons (inline SVGs)
const SearchIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
)

const FilterIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46" />
  </svg>
)

const GridIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
)

const ListIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
)

const PlusIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const ChevronLeftIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15,18 9,12 15,6" />
  </svg>
)

const ChevronRightIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9,18 15,12 9,6" />
  </svg>
)

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const StarIcon = ({ size = 16, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

// Custom hook for debounced value
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Filter Sidebar Component
function FilterSidebar({ filters, onFilterChange, onClearFilters, className = "", genres = [] }) {
  const ratings = [
    { value: 4, label: '4+ Stars' },
    { value: 3, label: '3+ Stars' },
    { value: 2, label: '2+ Stars' },
    { value: 1, label: '1+ Stars' }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Genres */}
      <div>
        <h3 className="font-semibold text-primary mb-3">Genre</h3>
        <div className="space-y-2">
          {genres.map(genre => (
            <label key={genre} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.genres.includes(genre)}
                onChange={(e) => {
                  const newGenres = e.target.checked
                    ? [...filters.genres, genre]
                    : filters.genres.filter(g => g !== genre)
                  onFilterChange({ genres: newGenres })
                }}
                className="w-4 h-4 rounded border-color text-primary-start focus:ring-primary-start focus:ring-2"
              />
              <span className="text-sm text-secondary">{genre}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Year Range */}
      <div>
        <h3 className="font-semibold text-primary mb-3">Publication Year</h3>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="From year"
            value={filters.yearFrom}
            onChange={(e) => onFilterChange({ yearFrom: e.target.value })}
            className="w-full px-3 py-2 bg-surface border border-color rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-start"
          />
          <input
            type="number"
            placeholder="To year"
            value={filters.yearTo}
            onChange={(e) => onFilterChange({ yearTo: e.target.value })}
            className="w-full px-3 py-2 bg-surface border border-color rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-start"
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-primary mb-3">Minimum Rating</h3>
        <div className="space-y-2">
          {ratings.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === value}
                onChange={() => onFilterChange({ minRating: value })}
                className="w-4 h-4 border-color text-primary-start focus:ring-primary-start focus:ring-2"
              />
              <div className="flex items-center gap-1">
                {Array.from({ length: value }, (_, i) => (
                  <StarIcon key={i} size={12} filled className="text-yellow-500" />
                ))}
                <span className="text-sm text-secondary ml-1">{label}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-color">
        <button
          onClick={onClearFilters}
          className="w-full px-4 py-2 text-sm border border-color rounded-lg text-secondary hover:bg-surface-hover transition-colors duration-200"
        >
          Clear All
        </button>
      </div>
    </div>
  )
}

// Mobile Filter Modal
function MobileFilterModal({ isOpen, onClose, filters, onFilterChange, onClearFilters, genres }) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in" 
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary rounded-t-2xl z-50 max-h-[80vh] overflow-y-auto animate-slide-up">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-primary">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors duration-200"
            >
              <XIcon />
            </button>
          </div>
          
          {/* Filter Content */}
          <FilterSidebar 
            filters={filters}
            onFilterChange={onFilterChange}
            onClearFilters={onClearFilters}
            genres={genres}
          />
          
          {/* Apply Button */}
          <div className="mt-6 pt-4 border-t border-color">
            <button
              onClick={onClose}
              className="w-full btn-primary py-3 rounded-xl font-semibold"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

// Pagination Component
function Pagination({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange }) {
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)
  
  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...')
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages)
    } else {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-12">
      {/* Page info */}
      <p className="text-sm text-secondary">
        Showing {startItem}-{endItem} of {totalItems} books
      </p>
      
      {/* Pagination buttons */}
      <div className="flex items-center gap-2">
        {/* Previous button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-color rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-hover transition-colors duration-200"
        >
          <ChevronLeftIcon />
          <span className="hidden sm:inline">Previous</span>
        </button>
        
        {/* Page numbers */}
        {totalPages > 1 && getVisiblePages().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            disabled={page === '...'}
            className={`px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
              page === currentPage
                ? 'gradient-bg text-white'
                : page === '...'
                ? 'cursor-default text-secondary'
                : 'border border-color hover:bg-surface-hover'
            }`}
          >
            {page}
          </button>
        ))}
        
        {/* Next button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-color rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-hover transition-colors duration-200"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  )
}

// Empty state component
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-32 h-32 mb-6 opacity-50">
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center">
          <SearchIcon size={48} className="text-white" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-primary mb-2">No books found</h3>
      <p className="text-secondary mb-6 max-w-md">
        We couldn't find any books matching your search criteria. Try adjusting your filters or search terms.
      </p>
      <Link
        to="/add-book"
        className="btn-primary px-6 py-3 rounded-xl font-semibold"
      >
        Add a Book
      </Link>
    </div>
  )
}

// Main BookList Component
export default function BookList() {
  const { isAuthenticated, api, user } = useAuth()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  
  // State management
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [currentPage, setCurrentPage] = useState(parseInt(searchParams.get('page')) || 1)
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recent')
  const [viewMode, setViewMode] = useState('grid')
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  
  const [filters, setFilters] = useState({
    genres: searchParams.get('genres')?.split(',') || [],
    yearFrom: searchParams.get('yearFrom') || '',
    yearTo: searchParams.get('yearTo') || '',
    minRating: parseInt(searchParams.get('minRating')) || 0
  })

  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  const itemsPerPage = 5

  // Fetch books
  async function loadBooks() {
    setLoading(true)
    setError(null)
    try {
      // Fetch first page to get total pages
      const first = await axios.get(`/api/books?page=1`)
      const totalPagesFromApi = first.data.totalPages || 1
      const allBooks = [...(first.data.items || [])]
      
      // Fetch remaining pages
      const restPromises = []
      for (let i = 2; i <= totalPagesFromApi; i++) {
        restPromises.push(axios.get(`/api/books?page=${i}`))
      }
      const rest = await Promise.all(restPromises)
      rest.forEach(r => allBooks.push(...(r.data.items || [])))

      // Get ratings for each book
      const booksWithRatings = await Promise.all(
        allBooks.map(async (book) => {
          try {
            const avgRes = await axios.get(`/api/reviews/book/${book._id}/average`)
            return { 
              ...book, 
              averageRating: avgRes.data.avgRating || 0, 
              reviewCount: avgRes.data.count || 0 
            }
          } catch {
            return { ...book, averageRating: 0, reviewCount: 0 }
          }
        })
      )
      
      setBooks(booksWithRatings)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load books')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  // Get available genres
  const availableGenres = useMemo(() => {
    const genreSet = new Set(books.map(book => book.genre).filter(Boolean))
    return Array.from(genreSet).sort()
  }, [books])

  // Filter and sort books
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = books.filter(book => {
      // Search filter
      if (debouncedSearchQuery) {
        const query = debouncedSearchQuery.toLowerCase()
        if (!book.title.toLowerCase().includes(query) && 
            !book.author.toLowerCase().includes(query)) {
          return false
        }
      }

      // Genre filter
      if (filters.genres.length > 0 && !filters.genres.includes(book.genre)) {
        return false
      }

      // Year filter
      if (filters.yearFrom && book.publishedYear < parseInt(filters.yearFrom)) {
        return false
      }
      if (filters.yearTo && book.publishedYear > parseInt(filters.yearTo)) {
        return false
      }

      // Rating filter
      if (filters.minRating > 0 && book.averageRating < filters.minRating) {
        return false
      }

      return true
    })

    // Sort books
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))
        break
      case 'year':
        filtered.sort((a, b) => (b.publishedYear || 0) - (a.publishedYear || 0))
        break
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      default: // recent
        filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    }

    return filtered
  }, [books, debouncedSearchQuery, filters, sortBy])

  // Paginated books
  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredAndSortedBooks.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredAndSortedBooks, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredAndSortedBooks.length / itemsPerPage)

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams()
    if (debouncedSearchQuery) params.set('search', debouncedSearchQuery)
    if (currentPage > 1) params.set('page', currentPage.toString())
    if (sortBy !== 'recent') params.set('sort', sortBy)
    if (filters.genres.length > 0) params.set('genres', filters.genres.join(','))
    if (filters.yearFrom) params.set('yearFrom', filters.yearFrom)
    if (filters.yearTo) params.set('yearTo', filters.yearTo)
    if (filters.minRating > 0) params.set('minRating', filters.minRating.toString())
    
    setSearchParams(params)
  }, [debouncedSearchQuery, currentPage, sortBy, filters, setSearchParams])

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [debouncedSearchQuery, filters, sortBy])

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const handleClearFilters = () => {
    setFilters({
      genres: [],
      yearFrom: '',
      yearTo: '',
      minRating: 0
    })
    setSearchQuery('')
    setSortBy('recent')
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  async function handleDeleteBook(book) {
    if (!book?._id) return
    const confirmed = window.confirm(`Delete "${book.title}"? This cannot be undone.`)
    if (!confirmed) return
    try {
      await api.delete(`/books/${book._id}`)
      // Optimistic update: remove from list
      setBooks(prev => prev.filter(b => b._id !== book._id))
      // If current page is now out of range, bump back
      const totalAfter = filteredAndSortedBooks.length - 1
      const newTotalPages = Math.max(1, Math.ceil(totalAfter / itemsPerPage))
      if (currentPage > newTotalPages) setCurrentPage(newTotalPages)
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete book')
    }
  }

  // Get active filter count
  const activeFiltersCount = filters.genres.length + 
    (filters.yearFrom ? 1 : 0) + 
    (filters.yearTo ? 1 : 0) + 
    (filters.minRating > 0 ? 1 : 0)

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="gradient-text text-responsive-3xl font-bold font-poppins mb-2">
            Explore Books
          </h1>
          <p className="text-responsive-lg text-secondary">
            Discover your next great read from our curated collection
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="sticky top-16 md:top-[70px] z-20 glass-heavy backdrop-blur-xl rounded-2xl p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface border border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-start transition-colors duration-200"
              />
            </div>

            {/* Filter & Sort Controls */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-3 bg-surface border border-color rounded-xl hover:bg-surface-hover transition-colors duration-200"
              >
                <FilterIcon size={16} />
                <span className="text-sm">Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-primary-start text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-surface border border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-start transition-colors duration-200"
              >
                <option value="recent">Sort: Recent</option>
                <option value="rating">Sort: Rating</option>
                <option value="year">Sort: Year</option>
                <option value="title">Sort: Title</option>
              </select>

              {/* View Toggle */}
              <div className="hidden sm:flex bg-surface border border-color rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'grid' ? 'bg-primary-start text-white' : 'text-secondary hover:text-primary'
                  }`}
                >
                  <GridIcon size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    viewMode === 'list' ? 'bg-primary-start text-white' : 'text-secondary hover:text-primary'
                  }`}
                >
                  <ListIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Filter Chips */}
          <div className="hidden lg:flex flex-wrap gap-2 mt-4">
            {filters.genres.map(genre => (
              <span
                key={genre}
                className="inline-flex items-center gap-1 px-3 py-1 bg-primary-start/10 text-primary-start border border-primary-start/20 rounded-full text-sm"
              >
                {genre}
                <button
                  onClick={() => handleFilterChange({ 
                    genres: filters.genres.filter(g => g !== genre) 
                  })}
                  className="ml-1 hover:text-primary-start/70"
                >
                  <XIcon size={12} />
                </button>
              </span>
            ))}
            {(filters.yearFrom || filters.yearTo) && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-start/10 text-primary-start border border-primary-start/20 rounded-full text-sm">
                {filters.yearFrom}-{filters.yearTo || 'Now'}
                <button
                  onClick={() => handleFilterChange({ yearFrom: '', yearTo: '' })}
                  className="ml-1 hover:text-primary-start/70"
                >
                  <XIcon size={12} />
                </button>
              </span>
            )}
            {filters.minRating > 0 && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-start/10 text-primary-start border border-primary-start/20 rounded-full text-sm">
                {filters.minRating}+ Stars
                <button
                  onClick={() => handleFilterChange({ minRating: 0 })}
                  className="ml-1 hover:text-primary-start/70"
                >
                  <XIcon size={12} />
                </button>
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-40">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-primary mb-4">Filters</h2>
                <FilterSidebar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  genres={availableGenres}
                />
              </div>
            </div>
          </div>

          {/* Books Grid */}
          <div className="flex-1">
            {loading ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {Array.from({ length: itemsPerPage }, (_, i) => (
                  <BookCard key={i} loading={true} />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                  onClick={loadBooks}
                  className="btn-primary px-6 py-3 rounded-xl font-semibold"
                >
                  Try Again
                </button>
              </div>
            ) : paginatedBooks.length > 0 ? (
              <>
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1'
                }`}>
                  {paginatedBooks.map((book) => (
                    <BookCard
                      key={book._id}
                      book={book}
                      onBookmark={(book, isBookmarked) => {
                        console.log(`${isBookmarked ? 'Added' : 'Removed'} "${book.title}"`)
                      }}
                      onDelete={(b) => handleDeleteBook(b)}
                    />
                  ))}
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredAndSortedBooks.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      {isAuthenticated && (
        <>
          <Link
            to="/add-book"
            className="fixed bottom-6 right-6 md:hidden w-14 h-14 gradient-bg rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-30"
          >
            <PlusIcon className="text-white" />
          </Link>

          {/* Desktop Add Button */}
          <Link
            to="/add-book"
            className="hidden md:block fixed top-24 right-6 btn-primary px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 z-30"
          >
            <div className="flex items-center gap-2">
              <PlusIcon size={16} />
              Add Book
            </div>
          </Link>
        </>
      )}

      {/* Mobile Filter Modal */}
      <MobileFilterModal
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        genres={availableGenres}
      />
    </div>
  )
}


