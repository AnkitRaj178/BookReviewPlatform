import { Router } from 'express';
import Book from '../models/Book.js';
import Review from '../models/Review.js';
import User from '../models/User.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const [booksCount, reviewsCount, usersCount, avgAgg] = await Promise.all([
      Book.countDocuments(),
      Review.countDocuments(),
      User.countDocuments(),
      Review.aggregate([
        {
          $group: {
            _id: null,
            avgRating: { $avg: '$rating' }
          }
        }
      ])
    ])

    const averageRating = avgAgg && avgAgg.length > 0 ? Number(avgAgg[0].avgRating || 0) : 0

    return res.json({
      booksCount,
      reviewsCount,
      usersCount,
      averageRating: Math.round(averageRating * 10) / 10
    })
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch stats', error: err.message })
  }
})

export default router;


