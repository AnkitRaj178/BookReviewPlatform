import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [avg, setAvg] = useState({ avgRating: 0, count: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [bRes, aRes] = await Promise.all([
        axios.get(`/api/books/${id}`),
        axios.get(`/api/reviews/book/${id}/average`)
      ])
      setBook(bRes.data)
      setAvg({ avgRating: aRes.data.avgRating || 0, count: aRes.data.count || 0 })
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <p>Loading...</p>
  if (!book) return <p>Not found</p>

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">{book.title}</h1>
      <p className="text-gray-600">by {book.author}</p>
      <p>{book.description}</p>
      <p className="text-sm text-gray-600">Genre: {book.genre} • Year: {book.publishedYear}</p>
      <p className="text-sm">Average rating: {avg.avgRating?.toFixed?.(1) || 0} ({avg.count} reviews)</p>
    </div>
  )
}


