import BookCard from './BookCard'

// Sample book data for demonstration
const sampleBooks = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A classic American novel set in the Jazz Age, exploring themes of decadence, idealism, resistance to change, social upheaval, and excess.',
    genre: 'Fiction',
    publishedYear: 1925,
    averageRating: 4.2,
    reviewCount: 1250,
    addedBy: {
      name: 'John Smith',
      username: 'johnsmith'
    }
  },
  {
    _id: '2',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    description: 'A fascinating exploration of how Homo sapiens came to dominate the world, from the Stone Age to the present.',
    genre: 'Non-Fiction',
    publishedYear: 2011,
    averageRating: 4.5,
    reviewCount: 2890,
    addedBy: {
      name: 'Sarah Johnson',
      username: 'sarahjohnson'
    }
  },
  {
    _id: '3',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    description: 'A psychological thriller about a marriage gone terribly wrong, told through alternating perspectives.',
    genre: 'Mystery',
    publishedYear: 2012,
    averageRating: 4.0,
    reviewCount: 3420,
    addedBy: {
      name: 'Mike Davis',
      username: 'mikedavis'
    }
  },
  {
    _id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    description: 'A timeless romance novel following Elizabeth Bennet as she navigates love, family, and society in 19th-century England.',
    genre: 'Romance',
    publishedYear: 1813,
    averageRating: 4.3,
    reviewCount: 5670,
    addedBy: {
      name: 'Emily Chen',
      username: 'emilychen'
    }
  },
  {
    _id: '5',
    title: 'Dune',
    author: 'Frank Herbert',
    description: 'An epic science fiction novel set on the desert planet Arrakis, following Paul Atreides in his quest for revenge.',
    genre: 'Sci-Fi',
    publishedYear: 1965,
    averageRating: 4.4,
    reviewCount: 4320,
    addedBy: {
      name: 'Alex Rodriguez',
      username: 'alexrodriguez'
    }
  },
  {
    _id: '6',
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'The definitive biography of Apple co-founder Steve Jobs, based on exclusive interviews with Jobs himself.',
    genre: 'Biography',
    publishedYear: 2011,
    averageRating: 4.1,
    reviewCount: 1890,
    addedBy: {
      name: 'Lisa Wang',
      username: 'lisawang'
    }
  },
  {
    _id: '7',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    description: 'An epic high-fantasy novel about the quest to destroy the One Ring and defeat the Dark Lord Sauron.',
    genre: 'Fantasy',
    publishedYear: 1954,
    averageRating: 4.6,
    reviewCount: 8940,
    addedBy: {
      name: 'Tom Wilson',
      username: 'tomwilson'
    }
  },
  {
    _id: '8',
    title: 'The Girl with the Dragon Tattoo',
    author: 'Stieg Larsson',
    description: 'A gripping thriller involving murder, family secrets, and corporate corruption in Sweden.',
    genre: 'Thriller',
    publishedYear: 2005,
    averageRating: 4.2,
    reviewCount: 2340,
    addedBy: {
      name: 'Anna Berg',
      username: 'annaberg'
    }
  }
]

export default function BookCardDemo() {
  const handleBookmark = (book, isBookmarked) => {
    console.log(`${isBookmarked ? 'Added' : 'Removed'} "${book.title}" ${isBookmarked ? 'to' : 'from'} wishlist`)
  }

  return (
    <div className="min-h-screen bg-primary px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="gradient-text text-responsive-3xl font-bold font-poppins mb-4">
            BookCard Component Demo
          </h1>
          <p className="text-responsive-lg text-secondary max-w-2xl mx-auto">
            A premium book card component with glassmorphism effects, hover animations, 
            and responsive design inspired by Amazon and Goodreads.
          </p>
        </div>

        {/* Features Overview */}
        <div className="glass rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6 font-poppins">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-primary mb-2">Visual Design</h3>
              <ul className="text-secondary space-y-1">
                <li>• Glassmorphism effects</li>
                <li>• Genre-based color coding</li>
                <li>• Gradient book covers</li>
                <li>• Smooth hover animations</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Interactive Elements</h3>
              <ul className="text-secondary space-y-1">
                <li>• Hover lift and scale effects</li>
                <li>• Bookmark functionality</li>
                <li>• Click to view details</li>
                <li>• Loading skeleton states</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">Content Features</h3>
              <ul className="text-secondary space-y-1">
                <li>• Star rating display</li>
                <li>• Review count</li>
                <li>• Author and genre info</li>
                <li>• User attribution</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Loading States */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6">Loading States</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <BookCard key={i} loading={true} />
            ))}
          </div>
        </div>

        {/* Book Cards Grid */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6">Different Genres & Styles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sampleBooks.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onBookmark={handleBookmark}
              />
            ))}
          </div>
        </div>

        {/* Usage Examples */}
        <div className="glass rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-primary mb-6 font-poppins">Usage Examples</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Basic Usage</h3>
              <div className="bg-surface rounded-lg p-4 text-sm text-secondary font-mono">
                {`<BookCard book={bookData} />`}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">With Bookmark Functionality</h3>
              <div className="bg-surface rounded-lg p-4 text-sm text-secondary font-mono">
                {`<BookCard 
  book={bookData} 
  onBookmark={(book, isBookmarked) => {
    console.log('Bookmark toggled:', book.title, isBookmarked)
  }} 
/>`}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Loading State</h3>
              <div className="bg-surface rounded-lg p-4 text-sm text-secondary font-mono">
                {`<BookCard loading={true} />`}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Expected Book Data Structure</h3>
              <div className="bg-surface rounded-lg p-4 text-sm text-secondary font-mono whitespace-pre">
{`{
  _id: "unique-id",
  title: "Book Title",
  author: "Author Name", 
  description: "Book description...",
  genre: "Fiction", // Fiction, Non-Fiction, Mystery, Romance, Sci-Fi, Biography
  publishedYear: 2023,
  averageRating: 4.2,
  reviewCount: 150,
  addedBy: {
    name: "User Name",
    username: "username"
  }
}`}
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Demo */}
        <div className="mt-12 text-center">
          <h2 className="text-xl font-semibold text-primary mb-4">Responsive Design</h2>
          <p className="text-secondary mb-6">
            The cards automatically adapt to different screen sizes:
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm">
            <span className="px-3 py-1 bg-surface border border-color rounded-full">
              📱 Mobile: 1 column
            </span>
            <span className="px-3 py-1 bg-surface border border-color rounded-full">
              📊 Tablet: 2 columns  
            </span>
            <span className="px-3 py-1 bg-surface border border-color rounded-full">
              💻 Desktop: 3-4 columns
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}