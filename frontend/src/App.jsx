import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Books from './pages/Books.jsx'
import BookDetails from './pages/BookDetails.jsx'
import MyBooks from './pages/MyBooks.jsx'
import AddBook from './pages/AddBook.jsx'
import AddEditBook from './pages/AddEditBook.jsx'
import BookList from './pages/BookList.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { useAuth } from './context/AuthContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

export default function App() {
  const { isAuthenticated, logout, user } = useAuth()
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col safe-area-inset-top safe-area-inset-bottom">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 xs:px-6 py-4 xs:py-6 max-w-7xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books-list" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/add-book" element={<AddBook />} />
            <Route path="/books/:id/edit" element={<AddEditBook />} />
            <Route path="/edit-book/:id" element={<AddEditBook />} />
            <Route path="/add-edit-book" element={<AddEditBook />} />
            <Route path="/my-books" element={<MyBooks />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}


