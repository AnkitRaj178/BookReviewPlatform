import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { BooksListSkeleton } from '../components/Skeletons.jsx'
import { showErrorToast, ToastMessages } from '../utils/toast.js'

// Lucide React Icons
const BookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const PlusIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const ChevronLeftIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15,18 9,12 15,6" />
  </svg>
)

const ChevronRightIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9,6 15,12 9,18" />
  </svg>
)

const UserIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

export default function Books() {
  const [data, setData] = useState({ items: [], page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)

  async function load(page = 1) {
    setLoading(true)
    try {
      const res = await axios.get(`/api/books?page=${page}`)
      setData(res.data)
    } catch (error) {
      console.error('Failed to load books:', error)
      showErrorToast(ToastMessages.BOOK_LOAD_ERROR)
      setData({ items: [], page: 1, totalPages: 1 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load(1) }, [])

  if (loading) {
    return (
      <div className="space-y-6 xs:space-y-8 animate-fade-in px-safe-left pr-safe-right">
        {/* Header Skeleton */}
        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 xs:gap-4">
          <div className="space-y-2 w-full xs:w-auto">
            <div className="h-8 xs:h-10 bg-gray-200 dark:bg-slate-700 rounded w-full xs:w-64 animate-pulse" />
            <div className="h-4 xs:h-5 bg-gray-200 dark:bg-slate-700 rounded w-full xs:w-96 animate-pulse" />
          </div>
          <div className="h-10 xs:h-12 bg-gray-200 dark:bg-slate-700 rounded-xl w-full xs:w-32 animate-pulse" />
        </div>
        
        {/* Books Grid Skeleton */}
        <BooksListSkeleton count={6} />
      </div>
    )
  }

  return (
    <div className="space-y-6 xs:space-y-8 animate-fade-in px-safe-left pr-safe-right">
      {/* Header */}
      <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 xs:gap-4">
        <div className="text-center xs:text-left">
          <h1 className="text-responsive-2xl md:text-responsive-3xl font-bold text-gray-900 dark:text-gray-100 mb-2 font-poppins">
            Books
          </h1>
          <p className="text-responsive-base text-gray-600 dark:text-gray-300">
            Explore our collection of amazing books and reviews
          </p>
        </div>
      </div>

      {/* Books Grid */}
      {data.items.length === 0 ? (
        <div className="text-center py-16 xs:py-20 px-4">
          <div className="w-24 h-24 xs:w-32 xs:h-32 mx-auto mb-6 xs:mb-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl xs:rounded-3xl flex items-center justify-center shadow-lg">
            <>
              <BookIcon size={40} className="text-white xs:hidden" />
              <BookIcon size={48} className="text-white hidden xs:block" />
            </>
          </div>
          <h3 className="text-responsive-2xl font-bold text-gray-900 dark:text-gray-100 mb-3 xs:mb-4">
            No books found
          </h3>
          <p className="text-responsive-lg text-gray-600 dark:text-gray-300 mb-6 xs:mb-8 max-w-lg mx-auto leading-relaxed">
            Be the first to add a book to our collection and help others discover great reads!
          </p>
          <Link 
            to="/add-book" 
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 xs:px-8 py-3 xs:py-4 rounded-xl xs:rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/25 text-sm xs:text-base min-w-[160px] text-center"
          >
            <>
              <PlusIcon size={18} className="xs:hidden" />
              <PlusIcon size={20} className="hidden xs:block" />
            </>
            Add First Book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 xs:gap-6">
          {data.items.map((book, index) => (
            <div
              key={book._id}
              className="bg-white dark:bg-slate-800 rounded-2xl xs:rounded-3xl border border-gray-200 dark:border-slate-700 p-4 xs:p-6 hover:shadow-lg hover:shadow-purple-500/10 dark:hover:shadow-purple-500/20 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Book Icon/Cover */}
              <div className="w-12 h-16 xs:w-16 xs:h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl xs:rounded-2xl mb-3 xs:mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <>
                  <BookIcon size={20} className="text-white xs:hidden" />
                  <BookIcon size={24} className="text-white hidden xs:block" />
                </>
              </div>
              
              {/* Book Info */}
              <div className="space-y-2 xs:space-y-3">
                <h2 className="text-base xs:text-lg lg:text-xl font-bold text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                  {book.title}
                </h2>
                
                <div className="flex items-center gap-1.5 xs:gap-2 text-gray-600 dark:text-gray-300">
                  <>
                    <UserIcon size={12} className="xs:hidden" />
                    <UserIcon size={14} className="hidden xs:block" />
                  </>
                  <span className="text-xs xs:text-sm font-medium">{book.author}</span>
                </div>
                
                {book.description && (
                  <p className="text-xs xs:text-sm text-gray-600 dark:text-gray-300 line-clamp-2 xs:line-clamp-3">
                    {book.description}
                  </p>
                )}
                
                {book.genre && (
                  <span className="inline-block px-2 xs:px-3 py-0.5 xs:py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full">
                    {book.genre}
                  </span>
                )}
                
                {/* View Button */}
                <Link 
                  to={`/books/${book._id}`} 
                  className="inline-flex items-center gap-1 xs:gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold text-xs xs:text-sm transition-colors duration-200 group-hover:underline"
                >
                  View Details
                  <>
                    <ChevronRightIcon size={14} className="xs:hidden" />
                    <ChevronRightIcon size={16} className="hidden xs:block" />
                  </>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="flex flex-col xs:flex-row items-center justify-center gap-3 xs:gap-2 pt-6 xs:pt-8 px-4">
          <button 
            disabled={data.page <= 1} 
            className="w-full xs:w-auto inline-flex items-center justify-center gap-1.5 xs:gap-2 px-4 xs:px-6 py-3 xs:py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 disabled:hover:scale-100 text-sm xs:text-base font-medium min-w-[120px] text-center" 
            onClick={() => load(data.page - 1)}
          >
            <>
              <ChevronLeftIcon size={14} className="xs:hidden" />
              <ChevronLeftIcon size={16} className="hidden xs:block" />
            </>
            Previous
          </button>
          
          <span className="px-4 xs:px-6 py-3 xs:py-3.5 text-xs xs:text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-700 rounded-xl whitespace-nowrap text-center">
            Page {data.page} of {data.totalPages}
          </span>
          
          <button 
            disabled={data.page >= data.totalPages} 
            className="w-full xs:w-auto inline-flex items-center justify-center gap-1.5 xs:gap-2 px-4 xs:px-6 py-3 xs:py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 disabled:hover:scale-100 text-sm xs:text-base font-medium min-w-[120px] text-center" 
            onClick={() => load(data.page + 1)}
          >
            Next
            <>
              <ChevronRightIcon size={14} className="xs:hidden" />
              <ChevronRightIcon size={16} className="hidden xs:block" />
            </>
          </button>
        </div>
      )}
    </div>
  )
}


