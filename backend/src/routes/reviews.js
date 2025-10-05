import { Router } from 'express';
import auth from '../middleware/auth.js';
import { getBookReviews, createReview, updateReview, deleteReview, getAverageRating } from '../controllers/reviewController.js';

const router = Router();

// Public
router.get('/book/:bookId', getBookReviews);
router.get('/book/:bookId/average', getAverageRating);

// Protected
router.post('/', auth, createReview);
router.put('/:id', auth, updateReview);
router.delete('/:id', auth, deleteReview);

export default router;


