# Skeleton Loading Components

Professional skeleton loading components with smooth shimmer animations that match Facebook and LinkedIn loading states.

## 🎨 Features

- **Shimmer Animations**: Smooth, non-distracting pulse animations
- **Dark Mode Support**: Automatic adaptation to light/dark themes
- **Performance Optimized**: Lightweight CSS animations
- **Match Real Content**: Same layout and spacing as actual components
- **Highly Customizable**: Easy to modify and extend

## 📦 Available Components

### Core Skeletons

#### `BookCardSkeleton`
Matches the BookCard component layout
- Cover image placeholder
- Title lines (2 lines)
- Author line with icon
- Genre badge and year
- Rating stars
- Description preview
- Footer with metadata

```jsx
import { BookCardSkeleton } from './components/Skeletons.jsx'

{loading ? <BookCardSkeleton /> : <BookCard book={book} />}
```

#### `BookDetailsSkeleton`
Complete book details page skeleton
- Header navigation
- Two-column layout (book info + reviews)
- Large cover image
- Detailed metadata sections
- Multiple review cards

```jsx
import { BookDetailsSkeleton } from './components/Skeletons.jsx'

{loading ? <BookDetailsSkeleton /> : <BookDetailsContent />}
```

#### `ReviewCardSkeleton`
Individual review card skeleton
- User avatar circle
- Name and date lines
- Rating stars
- Review text (3-4 lines)
- Action buttons footer

```jsx
import { ReviewCardSkeleton } from './components/Skeletons.jsx'

{loading ? <ReviewCardSkeleton /> : <ReviewCard review={review} />}
```

### List Skeletons

#### `BooksListSkeleton`
Grid of book card skeletons
```jsx
import { BooksListSkeleton } from './components/Skeletons.jsx'

<BooksListSkeleton count={6} /> // Shows 6 skeleton cards
```

#### `SearchResultsSkeleton`
Complete search results page
```jsx
import { SearchResultsSkeleton } from './components/Skeletons.jsx'

{loading ? <SearchResultsSkeleton /> : <SearchResults />}
```

### Form & UI Skeletons

#### `FormSkeleton`
Generic form with fields and buttons
```jsx
import { FormSkeleton } from './components/Skeletons.jsx'

{loading ? <FormSkeleton /> : <AddBookForm />}
```

#### `ProfileSkeleton`
User profile page skeleton
```jsx
import { ProfileSkeleton } from './components/Skeletons.jsx'

{loading ? <ProfileSkeleton /> : <UserProfile />}
```

#### `TableSkeleton`
Data table with customizable rows/columns
```jsx
import { TableSkeleton } from './components/Skeletons.jsx'

<TableSkeleton rows={5} columns={4} />
```

#### `StatsSkeleton`
Dashboard stats cards
```jsx
import { StatsSkeleton } from './components/Skeletons.jsx'

{loading ? <StatsSkeleton /> : <DashboardStats />}
```

#### `NavigationSkeleton`
Navigation bar skeleton
```jsx
import { NavigationSkeleton } from './components/Skeletons.jsx'

{loading ? <NavigationSkeleton /> : <Navbar />}
```

### Base Components

#### `SkeletonBase`
Base wrapper with pulse animation
```jsx
import { SkeletonBase } from './components/Skeletons.jsx'

<SkeletonBase className="custom-skeleton">
  {/* Your skeleton content */}
</SkeletonBase>
```

#### `SkeletonRect`
Rectangle placeholder
```jsx
import { SkeletonRect } from './components/Skeletons.jsx'

<SkeletonRect className="w-full h-20" />
```

#### `SkeletonCircle`
Circle placeholder (avatars, icons)
```jsx
import { SkeletonCircle } from './components/Skeletons.jsx'

<SkeletonCircle size={48} />
```

#### `SkeletonText`
Text line placeholder
```jsx
import { SkeletonText } from './components/Skeletons.jsx'

<SkeletonText width="75%" height="1rem" />
```

## 🚀 Usage Examples

### Basic Loading State
```jsx
import { BookCardSkeleton } from './components/Skeletons.jsx'

function BooksList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {loading ? (
        // Show 6 skeleton cards while loading
        Array.from({ length: 6 }).map((_, index) => (
          <BookCardSkeleton key={index} />
        ))
      ) : (
        // Show actual book cards
        books.map(book => (
          <BookCard key={book.id} book={book} />
        ))
      )}
    </div>
  )
}
```

### Custom Skeleton
```jsx
import { SkeletonBase, SkeletonText, SkeletonCircle } from './components/Skeletons.jsx'

function CustomSkeleton() {
  return (
    <SkeletonBase className="p-6 bg-white dark:bg-slate-800 rounded-lg">
      <div className="flex items-center gap-4 mb-4">
        <SkeletonCircle size={60} />
        <div className="space-y-2 flex-1">
          <SkeletonText width="70%" height="1.5rem" />
          <SkeletonText width="50%" height="1rem" />
        </div>
      </div>
      <SkeletonText width="100%" height="1rem" />
      <SkeletonText width="80%" height="1rem" />
    </SkeletonBase>
  )
}
```

### Conditional Rendering Pattern
```jsx
import { BooksListSkeleton } from './components/Skeletons.jsx'

function BooksPage() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Header skeleton */}
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-48 animate-pulse" />
          <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-32 animate-pulse" />
        </div>
        
        {/* Content skeleton */}
        <BooksListSkeleton count={9} />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage error={error} />
  }

  return <BooksList books={books} />
}
```

## 🎨 Customization

### Theme Colors
The skeletons automatically adapt to your theme using these CSS classes:
- Light theme: `bg-gray-200`
- Dark theme: `dark:bg-slate-700`

### Custom Shimmer Effect
Modify the shimmer animation in your CSS:
```css
@keyframes shimmer {
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
}

.animate-shimmer {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(255, 255, 255, 0.5) 60%,
    transparent 100%
  );
  background-size: 200px 100%;
  animation: shimmer 2s infinite;
}
```

### Custom Skeleton Component
```jsx
import { SkeletonBase, SkeletonText, SkeletonRect } from './components/Skeletons.jsx'

function MyCustomSkeleton() {
  return (
    <SkeletonBase className="bg-white dark:bg-slate-800 rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <SkeletonRect className="w-12 h-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <SkeletonText width="60%" height="1.25rem" />
          <SkeletonText width="40%" height="1rem" />
        </div>
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        <SkeletonText width="100%" height="1rem" />
        <SkeletonText width="90%" height="1rem" />
        <SkeletonText width="75%" height="1rem" />
      </div>
      
      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-700 flex justify-between">
        <SkeletonText width="80px" height="2rem" className="rounded-lg" />
        <SkeletonText width="60px" height="2rem" className="rounded-lg" />
      </div>
    </SkeletonBase>
  )
}
```

## 🎭 Animation Performance

- Uses CSS `transform` and `opacity` for 60fps animations
- Hardware-accelerated with `will-change: transform`
- Respects `prefers-reduced-motion` for accessibility
- Minimal DOM manipulation for smooth performance

## 📱 Responsive Design

All skeleton components are fully responsive and adapt to different screen sizes using Tailwind's responsive utilities:

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <BooksListSkeleton count={6} />
</div>
```

## ♿ Accessibility

- Semantic HTML structure
- Proper ARIA attributes (automatically handled)
- Respects `prefers-reduced-motion`
- High contrast ratios in both themes
- Screen reader friendly

## 🎯 Best Practices

1. **Match Real Content**: Always use skeleton components that match your actual component layouts
2. **Consistent Timing**: Use consistent loading states across your app
3. **Progressive Loading**: Consider showing different skeleton states for different loading phases
4. **Error Handling**: Always provide fallbacks for loading errors
5. **Performance**: Use skeletons for loading states > 500ms

## 🧪 Testing

Test your skeleton components in both light and dark modes:

```jsx
// In your tests
import { render } from '@testing-library/react'
import { BookCardSkeleton } from './components/Skeletons.jsx'

test('renders skeleton in light mode', () => {
  render(<BookCardSkeleton />)
  // Test skeleton presence and structure
})

test('renders skeleton in dark mode', () => {
  render(
    <div className="dark">
      <BookCardSkeleton />
    </div>
  )
  // Test dark mode styles
})
```

## 📄 License

These skeleton components are part of your BookHub application and follow the same license terms.

---

For more examples, check out the `SkeletonDemo.jsx` page which showcases all available skeleton components with live previews.