import { useState } from 'react'
import {
  BookCardSkeleton,
  BookDetailsSkeleton,
  ReviewCardSkeleton,
  BooksListSkeleton,
  SearchResultsSkeleton,
  FormSkeleton,
  ProfileSkeleton,
  TableSkeleton,
  StatsSkeleton,
  NavigationSkeleton
} from '../components/Skeletons.jsx'

// Demo wrapper component
function DemoSection({ title, children, className = "" }) {
  return (
    <div className={`space-y-4 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-slate-700 pb-2">
        {title}
      </h2>
      <div className="bg-gray-50 dark:bg-slate-900/50 rounded-xl p-6">
        {children}
      </div>
    </div>
  )
}

export default function SkeletonDemo() {
  const [activeDemo, setActiveDemo] = useState('bookCard')

  const demos = [
    { id: 'bookCard', name: 'Book Card Skeleton', component: <BookCardSkeleton /> },
    { id: 'booksList', name: 'Books List Skeleton', component: <BooksListSkeleton count={3} /> },
    { id: 'bookDetails', name: 'Book Details Skeleton', component: <BookDetailsSkeleton /> },
    { id: 'reviewCard', name: 'Review Card Skeleton', component: <ReviewCardSkeleton /> },
    { id: 'searchResults', name: 'Search Results Skeleton', component: <SearchResultsSkeleton /> },
    { id: 'form', name: 'Form Skeleton', component: <FormSkeleton /> },
    { id: 'profile', name: 'Profile Skeleton', component: <ProfileSkeleton /> },
    { id: 'table', name: 'Table Skeleton', component: <TableSkeleton rows={4} columns={3} /> },
    { id: 'stats', name: 'Stats Skeleton', component: <StatsSkeleton /> },
    { id: 'navigation', name: 'Navigation Skeleton', component: <NavigationSkeleton /> },
  ]

  const currentDemo = demos.find(demo => demo.id === activeDemo)

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-poppins">
          Skeleton Loading Components
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Professional loading states with smooth shimmer animations. Click on different components to see them in action.
        </p>
      </div>

      {/* Demo Controls */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Choose a skeleton component to preview:
        </h3>
        <div className="flex flex-wrap gap-2">
          {demos.map((demo) => (
            <button
              key={demo.id}
              onClick={() => setActiveDemo(demo.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeDemo === demo.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
              }`}
            >
              {demo.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Demo */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {currentDemo?.name}
          </h2>
          <span className="px-3 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full">
            Live Preview
          </span>
        </div>
        
        <div className="rounded-xl border-2 border-dashed border-gray-200 dark:border-slate-700 p-6 bg-gray-50/50 dark:bg-slate-900/25">
          {currentDemo?.component}
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Performance Optimized
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Lightweight components using CSS animations for smooth performance across all devices.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Highly Customizable
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Flexible components that can be easily customized to match your design requirements.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
              <path d="M9 12l2 2 4-4"/>
              <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"/>
              <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"/>
              <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"/>
              <path d="M12 21c0-1 1-3 3-3s3 2 3 3-1 3-3 3-3-2-3-3"/>
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
            Dark Mode Ready
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            All skeletons automatically adapt to light and dark themes with proper contrast ratios.
          </p>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Usage Examples
        </h2>
        
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Basic Usage
            </h3>
            <pre className="text-sm text-gray-600 dark:text-gray-300 overflow-x-auto">
              <code>{`import { BookCardSkeleton, BooksListSkeleton } from './components/Skeletons.jsx'

// Single skeleton
{loading ? <BookCardSkeleton /> : <BookCard book={book} />}

// Multiple skeletons
{loading ? <BooksListSkeleton count={6} /> : <BooksList books={books} />}`}</code>
            </pre>
          </div>

          <div className="bg-gray-50 dark:bg-slate-900/50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Available Components
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">BookCardSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">BookDetailsSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">ReviewCardSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">BooksListSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">SearchResultsSkeleton</code></li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">FormSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">ProfileSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">TableSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">StatsSkeleton</code></li>
                  <li>• <code className="bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded">NavigationSkeleton</code></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}