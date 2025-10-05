import { Router } from 'express';
import auth from '../backend/src/middleware/auth.js';
import { getBookReviews, createReview, updateReview, deleteReview, getAverageRating } from '../backend/src/controllers/reviewController.js';

const router = Router();

// Public
router.get('/book/:bookId', getBookReviews);
router.get('/book/:bookId/average', getAverageRating);

// Protected
router.post('/', auth, createReview);
router.put('/:id', auth, updateReview);
router.delete('/:id', auth, deleteReview);

export default router;
