import { Router } from 'express';
import auth from '../middleware/auth.js';
import User from '../models/User.js';
import Book from '../models/Book.js';
import Review from '../models/Review.js';

const router = Router();

// GET /api/users/me - current user's profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('name email');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch profile', error: err.message });
  }
});

// GET /api/users/me/books - books created by current user
router.get('/me/books', auth, async (req, res) => {
  try {
    const books = await Book.find({ addedBy: req.user.id }).sort({ createdAt: -1 });
    const bookIds = books.map(b => b._id);

    let statsMap = new Map();
    if (bookIds.length > 0) {
      const stats = await Review.aggregate([
        { $match: { bookId: { $in: bookIds } } },
        {
          $group: {
            _id: '$bookId',
            count: { $sum: 1 },
            avg: { $avg: '$rating' }
          }
        }
      ]);
      statsMap = new Map(stats.map(s => [String(s._id), { reviewCount: s.count, averageRating: Math.round((s.avg || 0) * 10) / 10 }]));
    }

    const items = books.map(b => {
      const s = statsMap.get(String(b._id)) || { reviewCount: 0, averageRating: 0 };
      return {
        ...b.toObject(),
        reviewCount: s.reviewCount,
        averageRating: s.averageRating
      };
    });

    return res.json({ items });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user books', error: err.message });
  }
});

// GET /api/users/me/reviews - reviews by current user (populate book title)
router.get('/me/reviews', auth, async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('bookId', 'title');
    return res.json({ items: reviews });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user reviews', error: err.message });
  }
});

export default router;


