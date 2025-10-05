import { Router } from 'express';
import auth from '../middleware/auth.js';
import { getAllBooks, getBookById, createBook, updateBook, deleteBook } from '../controllers/bookController.js';
import { createReview } from '../controllers/reviewController.js';

const router = Router();

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Protected routes
router.post('/', auth, createBook);
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

// Nested review route (Book Details page -> Add Review)
router.post('/:id/reviews', auth, (req, res) => {
  req.body.bookId = req.params.id; // attach bookId automatically
  return createReview(req, res);
});

export default router;
