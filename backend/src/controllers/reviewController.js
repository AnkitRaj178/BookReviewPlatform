import Review from '../models/Review.js';
import mongoose from 'mongoose';

export async function getBookReviews(req, res) {
  try {
    const { bookId } = req.params;
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const reviews = await Review.find({ bookId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    return res.json(reviews);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch reviews', error: err.message });
  }
}

export async function createReview(req, res) {
  try {
    const { bookId, rating, reviewText } = req.body;
    if (!bookId || typeof rating === 'undefined' || !reviewText) {
      return res.status(400).json({ message: 'bookId, rating and reviewText are required' });
    }
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Rating must be a number between 1 and 5' });
    }
    const existing = await Review.findOne({ bookId, userId: req.user.id });
    if (existing) {
      return res.status(409).json({ message: 'You have already reviewed this book' });
    }
    const review = await Review.create({
      bookId,
      userId: req.user.id,
      rating: numericRating,
      reviewText: String(reviewText).trim()
    });
    const populated = await review.populate('userId', 'name email');
    return res.status(201).json(populated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Duplicate review not allowed' });
    }
    return res.status(500).json({ message: 'Failed to create review', error: err.message });
  }
}

export async function updateReview(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid review id' });
    }
    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    if (String(review.userId) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to update this review' });
    }
    const updatable = ['rating', 'reviewText'];
    for (const key of updatable) {
      if (key in req.body) {
        if (key === 'rating') {
          const numericRating = Number(req.body[key]);
          if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
            return res.status(400).json({ message: 'Rating must be a number between 1 and 5' });
          }
          review[key] = numericRating;
        } else {
          review[key] = String(req.body[key]).trim();
        }
      }
    }
    await review.save();
    const populated = await review.populate('userId', 'name email');
    return res.json(populated);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update review', error: err.message });
  }
}

export async function deleteReview(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid review id' });
    }
    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    if (String(review.userId) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }
    await review.deleteOne();
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete review', error: err.message });
  }
}

export async function getAverageRating(req, res) {
  try {
    const { bookId } = req.params;
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const result = await Review.aggregate([
      { $match: { bookId: new mongoose.Types.ObjectId(bookId) } },
      { $group: { _id: '$bookId', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);
    if (!result.length) {
      return res.json({ bookId, avgRating: 0, count: 0 });
    }
    const { avgRating, count } = result[0];
    return res.json({ bookId, avgRating, count });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to compute average rating', error: err.message });
  }
}


