import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import axios from 'axios'
import BookCard from '../components/BookCard.jsx'

export default function MyBooks() {
  const { user, api, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadMyBooks() {
    setLoading(true)
    setError('')
    try {
      // Use dedicated endpoint that returns review stats
      const res = await api.get('/users/me/books')
      setBooks(res.data.items || [])
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load your books')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isAuthenticated) return
    loadMyBooks()
  }, [isAuthenticated])

  async function handleDelete(book) {
    if (!book?._id) return
    const ok = window.confirm(`Delete "${book.title}"?`)
    if (!ok) return
    try {
      await api.delete(`/books/${book._id}`)
      setBooks(prev => prev.filter(b => b._id !== book._id))
    } catch (e) {
      alert(e?.response?.data?.message || 'Delete failed')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Link to="/login" className="btn-primary px-6 py-3 rounded-xl font-semibold">Login</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="gradient-text text-responsive-3xl font-bold">My Books</h1>
          <Link to="/add-book" className="btn-primary px-4 py-2 rounded-xl font-semibold">Add Book</Link>
        </div>

        {loading ? (
          <p className="text-secondary">Loading...</p>
        ) : error ? (
          <div className="text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button onClick={loadMyBooks} className="btn-primary px-6 py-3 rounded-xl font-semibold">Retry</button>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-secondary mb-6">You haven't added any books yet.</p>
            <Link to="/add-book" className="btn-primary px-6 py-3 rounded-xl font-semibold">Add your first book</Link>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {books.map(b => (
              <BookCard key={b._id} book={b} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


