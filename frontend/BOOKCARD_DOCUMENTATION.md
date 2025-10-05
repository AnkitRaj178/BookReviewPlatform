# BookCard Component Documentation

A premium, highly interactive book card component designed for modern book review platforms with glassmorphism effects, smooth animations, and responsive design.

## Overview

The BookCard component displays book information in an elegant, card-based layout inspired by Amazon and Goodreads. It features hover animations, genre-based color coding, star ratings, and optional bookmark functionality.

## Features

### 🎨 **Visual Design**
- **Glassmorphism Effects**: Modern glass morphism with backdrop blur
- **Genre-Based Theming**: Different colors and gradients for each genre
- **Smooth Animations**: Hover lift, scale, and transition effects
- **Responsive Design**: Adapts from mobile to desktop layouts
- **Loading Skeleton**: Animated placeholder for loading states

### ⚡ **Interactive Elements**
- **Hover Effects**: Card lifts and scales on hover (1.02x scale, -4px translateY)
- **Click to Navigate**: Navigates to `/books/:id` on card click
- **Bookmark Toggle**: Optional wishlist/bookmark functionality
- **Cover Overlay**: "View Details" text appears on hover

### 📊 **Content Display**
- **Star Rating System**: Visual star display with numeric rating
- **Review Count**: Shows number of reviews
- **Genre Badges**: Color-coded pills for different genres
- **Author Information**: With user icon
- **Publication Year**: With calendar icon
- **User Attribution**: Shows who added the book

## Props

```typescript
interface BookCardProps {
  book: {
    _id: string
    title: string
    author: string
    description?: string
    genre: string
    publishedYear?: number
    averageRating?: number
    reviewCount?: number
    addedBy?: {
      name?: string
      username?: string
    }
  }
  loading?: boolean
  onBookmark?: (book: object, isBookmarked: boolean) => void
}
```

## Usage

### Basic Usage
```jsx
import BookCard from './components/BookCard'

function BookList() {
  const book = {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A classic American novel...',
    genre: 'Fiction',
    publishedYear: 1925,
    averageRating: 4.2,
    reviewCount: 1250,
    addedBy: {
      name: 'John Smith',
      username: 'johnsmith'
    }
  }

  return <BookCard book={book} />
}
```

### With Bookmark Functionality
```jsx
function BookList() {
  const handleBookmark = (book, isBookmarked) => {
    if (isBookmarked) {
      // Add to wishlist
      addToWishlist(book._id)
    } else {
      // Remove from wishlist
      removeFromWishlist(book._id)
    }
  }

  return (
    <BookCard 
      book={book} 
      onBookmark={handleBookmark}
    />
  )
}
```

### Loading State
```jsx
function BookList({ loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }, (_, i) => (
          <BookCard key={i} loading={true} />
        ))}
      </div>
    )
  }

  // ... render actual books
}
```

### Grid Layout
```jsx
function BookGrid({ books }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map(book => (
        <BookCard key={book._id} book={book} />
      ))}
    </div>
  )
}
```

## Genre Color Mapping

The component automatically applies different colors based on the book's genre:

| Genre | Badge Color | Cover Gradient |
|-------|-------------|----------------|
| Fiction | Blue | Blue 500-700 |
| Non-Fiction | Green | Green 500-700 |
| Mystery | Purple | Purple 500-700 |
| Romance | Pink | Pink 500-700 |
| Sci-Fi / Science Fiction | Indigo | Indigo 500-700 |
| Biography | Orange | Orange 500-700 |
| Fantasy | Violet | Violet 500-700 |
| Thriller | Red | Red 500-700 |
| History | Amber | Amber 500-700 |
| Default | Gray | Gray 500-700 |

## StarRating Sub-Component

The component includes a reusable `StarRating` component that can be imported separately:

```jsx
import { StarRating } from './components/BookCard'

function ReviewDisplay({ rating }) {
  return (
    <div>
      <StarRating 
        rating={4.5} 
        maxRating={5} 
        size={20} 
        showNumber={true} 
      />
    </div>
  )
}
```

### StarRating Props
- `rating: number` - Current rating (0-5)
- `maxRating: number` - Maximum rating (default: 5)
- `size: number` - Star size in pixels (default: 16)
- `showNumber: boolean` - Show numeric rating (default: true)

## Responsive Behavior

### Grid Layout Recommendations
```css
/* Mobile: 1 column */
.book-grid {
  grid-template-columns: 1fr;
}

/* Tablet: 2 columns */
@media (min-width: 640px) {
  .book-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 3-4 columns */
@media (min-width: 1024px) {
  .book-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .book-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Card Dimensions
- **Height**: Auto-adjusting based on content
- **Cover**: Fixed 240px height (15rem)
- **Width**: 100% of container (responsive)
- **Aspect Ratio**: Maintains book-like proportions

## Animation Details

### Hover Animations
```css
/* Card hover effect */
.book-card:hover {
  transform: scale(1.02) translateY(-4px);
  box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

/* Cover overlay fade */
.cover-overlay {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.book-card:hover .cover-overlay {
  opacity: 1;
}
```

### Loading Animation
The skeleton uses a pulse animation while content loads:
```css
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

## Accessibility Features

### Keyboard Navigation
- **Tab Navigation**: Card is focusable and keyboard accessible
- **Enter/Space**: Activates card click (navigation)
- **Focus Indicators**: Clear focus outline on card focus

### Screen Reader Support
- **Semantic HTML**: Uses proper heading hierarchy
- **Alt Text**: Meaningful descriptions for icons
- **ARIA Labels**: Bookmark button has proper labels

### Color Contrast
- **WCAG AA Compliant**: All text meets contrast requirements
- **Dark Mode Support**: Automatically adapts to theme
- **High Contrast**: Works with high contrast mode

## Performance Optimizations

### Rendering Performance
- **Pure Components**: Minimal re-renders
- **CSS Transforms**: Hardware-accelerated animations
- **Lazy Loading**: Support for lazy loading images (future)

### Bundle Size
- **Inline SVGs**: No external icon dependencies
- **Tree Shaking**: Only used utilities included
- **Minimal JavaScript**: Most animations are CSS-based

## Error Handling

### Missing Data
```jsx
// Component handles missing data gracefully
const book = {
  _id: '1',
  title: '', // Shows 'Untitled'
  author: '', // Shows 'Unknown Author'  
  genre: '', // Defaults to 'Fiction'
  // Other fields optional
}
```

### Navigation Errors
```jsx
// Only navigates if _id exists
const handleCardClick = () => {
  if (_id) {
    navigate(`/books/${_id}`)
  }
}
```

### Bookmark Errors
```jsx
// Bookmark function is optional
const handleBookmark = (book, isBookmarked) => {
  try {
    onBookmark?.(book, isBookmarked)
  } catch (error) {
    console.error('Bookmark error:', error)
  }
}
```

## Customization

### Theme Customization
```css
/* Override genre colors */
:root {
  --genre-fiction: #3b82f6;
  --genre-mystery: #8b5cf6;
  /* ... other genre colors */
}
```

### Animation Customization
```css
/* Faster hover animation */
.book-card {
  transition: all 0.2s ease;
}

/* Larger hover scale */
.book-card:hover {
  transform: scale(1.05) translateY(-8px);
}
```

### Size Customization
```css
/* Larger cards */
.book-card {
  max-width: 300px;
}

.book-card .cover {
  height: 300px;
}
```

## Testing Guidelines

### Unit Tests
```javascript
import { render, screen, fireEvent } from '@testing-library/react'
import BookCard from './BookCard'

test('renders book information', () => {
  const book = {
    _id: '1',
    title: 'Test Book',
    author: 'Test Author',
    genre: 'Fiction'
  }
  
  render(<BookCard book={book} />)
  
  expect(screen.getByText('Test Book')).toBeInTheDocument()
  expect(screen.getByText('Test Author')).toBeInTheDocument()
})

test('handles click navigation', () => {
  const mockNavigate = jest.fn()
  // ... test navigation
})
```

### Visual Testing
- **Hover States**: Test all hover animations
- **Loading States**: Verify skeleton appearance
- **Responsive**: Test on different screen sizes
- **Themes**: Test light and dark modes

### Accessibility Testing
```javascript
test('keyboard navigation', () => {
  render(<BookCard book={book} />)
  
  const card = screen.getByRole('article')
  fireEvent.focus(card)
  fireEvent.keyDown(card, { key: 'Enter' })
  
  // Assert navigation occurred
})
```

## Integration Examples

### With API Data
```jsx
function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBooks()
      .then(setBooks)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }, (_, i) => (
          <BookCard key={i} loading={true} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {books.map(book => (
        <BookCard key={book._id} book={book} />
      ))}
    </div>
  )
}
```

### With Search/Filter
```jsx
function SearchableBookList() {
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const filtered = books.filter(book => 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredBooks(filtered)
  }, [books, searchTerm])

  return (
    <div>
      <input 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search books..."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {filteredBooks.map(book => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  )
}
```

## Browser Support

### Fully Supported
- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

### Graceful Degradation
- **Backdrop Filter**: Falls back to solid backgrounds
- **CSS Grid**: Flexbox fallbacks provided
- **Line Clamp**: Falls back to overflow hidden

## Future Enhancements

### Planned Features
- [ ] Image lazy loading for book covers
- [ ] Wishlist synchronization
- [ ] Reading progress indicators
- [ ] Social sharing buttons
- [ ] Quick preview modal
- [ ] Drag and drop for lists

### Performance Improvements
- [ ] Virtual scrolling for large lists
- [ ] Image optimization
- [ ] Intersection Observer for animations
- [ ] Bundle splitting

---

*The BookCard component is production-ready and designed for scalability, accessibility, and performance.*