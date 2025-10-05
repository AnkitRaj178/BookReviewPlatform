import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title is required']
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description should be at least 10 characters']
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true
    },
    publishedYear: {
      type: Number,
      required: [true, 'Published year is required'],
      min: [0, 'Published year must be a positive number']
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'AddedBy (user) is required']
    }
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: false }
  }
);

// Useful indexes
bookSchema.index({ title: 'text', author: 'text', description: 'text', genre: 'text' });
bookSchema.index({ genre: 1, publishedYear: -1 });
bookSchema.index({ addedBy: 1, createdAt: -1 });

const Book = mongoose.model('Book', bookSchema);
export default Book;


