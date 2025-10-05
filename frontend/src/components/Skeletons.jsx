// Skeleton Loading Components
// Professional loading states with shimmer animations

// Base Skeleton Component with shimmer effect
function SkeletonBase({ className = "", children, ...props }) {
  return (
    <div 
      className={`animate-pulse ${className}`} 
      {...props}
    >
      {children}
    </div>
  )
}

// Shimmer Rectangle Component
function SkeletonRect({ className = "", style = {} }) {
  return (
    <div 
      className={`bg-gray-200 dark:bg-slate-700 rounded ${className}`}
      style={style}
    />
  )
}

// Shimmer Circle Component
function SkeletonCircle({ size = 40, className = "" }) {
  return (
    <div 
      className={`bg-gray-200 dark:bg-slate-700 rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

// Shimmer Text Line Component
function SkeletonText({ width = "100%", height = "1rem", className = "" }) {
  return (
    <div 
      className={`bg-gray-200 dark:bg-slate-700 rounded ${className}`}
      style={{ width, height }}
    />
  )
}

// Book Card Skeleton - matches BookCard component layout
export function BookCardSkeleton() {
  return (
    <SkeletonBase className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm">
      {/* Cover Image Area */}
      <div className="h-60 bg-gray-200 dark:bg-slate-700 relative">
        {/* Shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-slate-600/20 to-transparent animate-shimmer" />
      </div>
      
      {/* Content Section */}
      <div className="p-6 space-y-4">
        {/* Title (2 lines) */}
        <div className="space-y-2">
          <SkeletonText width="85%" height="1.25rem" />
          <SkeletonText width="60%" height="1.25rem" />
        </div>
        
        {/* Author */}
        <div className="flex items-center gap-2">
          <SkeletonCircle size={16} />
          <SkeletonText width="40%" height="0.875rem" />
        </div>
        
        {/* Genre Badge and Year */}
        <div className="flex items-center justify-between">
          <SkeletonText width="25%" height="1.5rem" className="rounded-full" />
          <SkeletonText width="15%" height="0.75rem" />
        </div>
        
        {/* Description */}
        <div className="space-y-2">
          <SkeletonText width="100%" height="0.875rem" />
          <SkeletonText width="75%" height="0.875rem" />
        </div>
        
        {/* Footer */}
        <div className="pt-3 border-t border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            {/* Rating Stars */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <SkeletonCircle key={i} size={14} />
              ))}
              <SkeletonText width="2rem" height="0.75rem" className="ml-2" />
            </div>
          </div>
        </div>
        
        {/* Added by section */}
        <div className="pt-2 border-t border-gray-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <SkeletonCircle size={16} />
            <SkeletonText width="35%" height="0.75rem" />
          </div>
        </div>
      </div>
    </SkeletonBase>
  )
}

// Book Details Skeleton - matches BookDetail page layout
export function BookDetailsSkeleton() {
  return (
    <SkeletonBase className="max-w-6xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-8">
        <SkeletonText width="6rem" height="2.5rem" className="rounded-xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Book Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Book Info Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Book Cover */}
              <div className="flex-shrink-0">
                <SkeletonRect className="w-48 h-64 md:w-56 md:h-72" />
              </div>
              
              {/* Book Details */}
              <div className="flex-1 space-y-6">
                {/* Title */}
                <div className="space-y-3">
                  <SkeletonText width="90%" height="2rem" />
                  <SkeletonText width="70%" height="2rem" />
                </div>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <SkeletonCircle size={20} />
                  <SkeletonText width="30%" height="1.25rem" />
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <SkeletonCircle key={i} size={20} />
                    ))}
                  </div>
                  <SkeletonText width="6rem" height="1rem" />
                </div>
                
                {/* Metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <SkeletonText width="40%" height="0.875rem" />
                    <SkeletonText width="25%" height="1.5rem" className="rounded-full" />
                  </div>
                  <div className="space-y-2">
                    <SkeletonText width="50%" height="0.875rem" />
                    <SkeletonText width="30%" height="1rem" />
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <SkeletonText width="8rem" height="2.5rem" className="rounded-xl" />
                  <SkeletonText width="6rem" height="2.5rem" className="rounded-xl" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Description Section */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
            <SkeletonText width="30%" height="1.5rem" className="mb-6" />
            <div className="space-y-3">
              <SkeletonText width="100%" height="1rem" />
              <SkeletonText width="95%" height="1rem" />
              <SkeletonText width="88%" height="1rem" />
              <SkeletonText width="92%" height="1rem" />
              <SkeletonText width="75%" height="1rem" />
            </div>
          </div>
        </div>
        
        {/* Right Column - Reviews */}
        <div className="space-y-6">
          {/* Reviews Header */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
            <SkeletonText width="40%" height="1.5rem" className="mb-4" />
            <SkeletonText width="8rem" height="2.5rem" className="rounded-xl" />
          </div>
          
          {/* Review Cards */}
          {[...Array(4)].map((_, index) => (
            <ReviewCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </SkeletonBase>
  )
}

// Review Card Skeleton - matches review card layout
export function ReviewCardSkeleton() {
  return (
    <SkeletonBase className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <SkeletonCircle size={48} />
          
          <div className="space-y-2">
            {/* Name */}
            <SkeletonText width="7rem" height="1rem" />
            {/* Date */}
            <SkeletonText width="4rem" height="0.75rem" />
          </div>
        </div>
        
        {/* Rating Stars */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <SkeletonCircle key={i} size={16} />
          ))}
        </div>
      </div>
      
      {/* Review Text */}
      <div className="space-y-2">
        <SkeletonText width="100%" height="0.875rem" />
        <SkeletonText width="95%" height="0.875rem" />
        <SkeletonText width="88%" height="0.875rem" />
        <SkeletonText width="60%" height="0.875rem" />
      </div>
      
      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-4">
          <SkeletonText width="3rem" height="0.875rem" />
          <SkeletonText width="3rem" height="0.875rem" />
        </div>
        <SkeletonText width="2rem" height="0.875rem" />
      </div>
    </SkeletonBase>
  )
}

// Books List Skeleton - for multiple book cards
export function BooksListSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(count)].map((_, index) => (
        <BookCardSkeleton key={index} />
      ))}
    </div>
  )
}

// Search Results Skeleton
export function SearchResultsSkeleton() {
  return (
    <SkeletonBase className="space-y-6">
      {/* Search header */}
      <div className="flex items-center justify-between">
        <SkeletonText width="12rem" height="2rem" />
        <SkeletonText width="6rem" height="1rem" />
      </div>
      
      {/* Filters */}
      <div className="flex gap-2">
        {[...Array(4)].map((_, i) => (
          <SkeletonText key={i} width="4rem" height="2rem" className="rounded-full" />
        ))}
      </div>
      
      {/* Results */}
      <BooksListSkeleton count={9} />
    </SkeletonBase>
  )
}

// Form Skeleton - for loading forms
export function FormSkeleton() {
  return (
    <SkeletonBase className="space-y-6">
      {/* Form fields */}
      {[...Array(5)].map((_, index) => (
        <div key={index} className="space-y-2">
          <SkeletonText width="6rem" height="1rem" />
          <SkeletonText width="100%" height="3rem" className="rounded-xl" />
        </div>
      ))}
      
      {/* Buttons */}
      <div className="flex gap-4 pt-6">
        <SkeletonText width="8rem" height="3rem" className="rounded-xl" />
        <SkeletonText width="6rem" height="3rem" className="rounded-xl" />
      </div>
    </SkeletonBase>
  )
}

// Profile Skeleton
export function ProfileSkeleton() {
  return (
    <SkeletonBase className="space-y-8">
      {/* Profile header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
        <div className="flex items-center gap-6">
          <SkeletonCircle size={120} />
          <div className="space-y-4 flex-1">
            <SkeletonText width="15rem" height="2rem" />
            <SkeletonText width="10rem" height="1rem" />
            <div className="flex gap-6">
              <SkeletonText width="4rem" height="1rem" />
              <SkeletonText width="4rem" height="1rem" />
              <SkeletonText width="4rem" height="1rem" />
            </div>
          </div>
        </div>
      </div>
      
      {/* User's books */}
      <div className="space-y-6">
        <SkeletonText width="8rem" height="1.5rem" />
        <BooksListSkeleton count={3} />
      </div>
    </SkeletonBase>
  )
}

// Table Skeleton - for data tables
export function TableSkeleton({ rows = 5, columns = 4 }) {
  return (
    <SkeletonBase className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden">
      {/* Table header */}
      <div className="border-b border-gray-200 dark:border-slate-700 p-6">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {[...Array(columns)].map((_, i) => (
            <SkeletonText key={i} width="60%" height="1rem" />
          ))}
        </div>
      </div>
      
      {/* Table rows */}
      <div className="divide-y divide-gray-200 dark:divide-slate-700">
        {[...Array(rows)].map((_, rowIndex) => (
          <div key={rowIndex} className="p-6">
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
              {[...Array(columns)].map((_, colIndex) => (
                <SkeletonText key={colIndex} width={`${60 + Math.random() * 30}%`} height="1rem" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SkeletonBase>
  )
}

// Stats Skeleton - for dashboard stats
export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, index) => (
        <SkeletonBase key={index} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <SkeletonText width="4rem" height="0.875rem" />
              <SkeletonText width="3rem" height="2rem" />
            </div>
            <SkeletonCircle size={48} />
          </div>
        </SkeletonBase>
      ))}
    </div>
  )
}

// Navigation Skeleton
export function NavigationSkeleton() {
  return (
    <SkeletonBase className="flex items-center justify-between p-4">
      {/* Logo */}
      <SkeletonText width="8rem" height="2rem" />
      
      {/* Navigation items */}
      <div className="hidden md:flex items-center gap-6">
        {[...Array(4)].map((_, i) => (
          <SkeletonText key={i} width="4rem" height="1rem" />
        ))}
      </div>
      
      {/* User menu */}
      <div className="flex items-center gap-3">
        <SkeletonText width="2rem" height="2rem" className="rounded-lg" />
        <SkeletonCircle size={32} />
      </div>
    </SkeletonBase>
  )
}

// Export all skeleton components
export {
  SkeletonBase,
  SkeletonRect,
  SkeletonCircle,
  SkeletonText
}

// Default export for convenience
export default {
  BookCardSkeleton,
  BookDetailsSkeleton,
  ReviewCardSkeleton,
  BooksListSkeleton,
  SearchResultsSkeleton,
  FormSkeleton,
  ProfileSkeleton,
  TableSkeleton,
  StatsSkeleton,
  NavigationSkeleton,
  SkeletonBase,
  SkeletonRect,
  SkeletonCircle,
  SkeletonText
}