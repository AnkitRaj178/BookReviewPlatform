import Book from '../models/Book.js';
import mongoose from 'mongoose';
import Review from '../models/Review.js';

// GET /api/books
// GET /api/books?page=1
// GET /api/books?page=1&search=keyword&genre=Fiction&sort=publishedYear:desc
export async function getAllBooks(req, res) {
  try {
    const pageSize = 5; // exactly 5 books per page
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * pageSize;

    // Build filters
    const filters = {};
    if (req.query.search) {
      const regex = new RegExp(req.query.search, 'i'); // case-insensitive
      filters.$or = [{ title: regex }, { author: regex }];
    }
    if (req.query.genre) {
      filters.genre = req.query.genre;
    }

    // Sorting
    let sort = { createdAt: -1 }; // default: newest first
    if (req.query.sort) {
      const [field, order] = req.query.sort.split(':');
      sort = { [field]: order === 'asc' ? 1 : -1 };
    }

    const [items, total] = await Promise.all([
      Book.find(filters)
        .sort(sort)
        .skip(skip)
        .limit(pageSize)
        .populate('addedBy', 'name email'),
      Book.countDocuments(filters)
    ]);

    return res.json({
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      items
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch books', error: err.message });
  }
}



export async function getBookById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }

    const book = await Book.findById(id).populate('addedBy', 'name email');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // fetch reviews for this book
    const reviews = await Review.find({ bookId: id })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');

    // calculate avg rating
    const avgRating =
      reviews.length === 0
        ? 0
        : +(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2);

    return res.json({
      book,
      reviews,
      avgRating,
      reviewCount: reviews.length,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch book', error: err.message });
  }
}

export async function createBook(req, res) {
  try {
    const { title, author, description, genre, publishedYear } = req.body;
    if (!title || !author || !description || !genre || typeof publishedYear === 'undefined') {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const numericYear = Number(publishedYear);
    if (!Number.isFinite(numericYear) || numericYear < 0) {
      return res.status(400).json({ message: 'Published year must be a valid number' });
    }

    const book = await Book.create({
      title: String(title).trim(),
      author: String(author).trim(),
      description: String(description).trim(),
      genre: String(genre).trim(),
      publishedYear: numericYear,
      addedBy: req.user.id
    });

    const populated = await book.populate('addedBy', 'name email');
    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create book', error: err.message });
  }
}

export async function updateBook(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (String(book.addedBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to update this book' });
    }

    const updatable = ['title', 'author', 'description', 'genre', 'publishedYear'];
    for (const key of updatable) {
      if (key in req.body) {
        if (key === 'publishedYear') {
          const numericYear = Number(req.body[key]);
          if (!Number.isFinite(numericYear) || numericYear < 0) {
            return res.status(400).json({ message: 'Published year must be a valid number' });
          }
          book[key] = numericYear;
        } else {
          book[key] = String(req.body[key]).trim();
        }
      }
    }
    await book.save();
    const populated = await book.populate('addedBy', 'name email');
    return res.json(populated);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update book', error: err.message });
  }
}

export async function deleteBook(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (String(book.addedBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to delete this book' });
    }

    // cascade delete reviews linked to this book
    await Review.deleteMany({ bookId: book._id });

    await book.deleteOne();

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete book', error: err.message });
  }
}


