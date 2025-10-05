import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connect } from './src/config/db.js';
import healthRouter from './src/routes/health.js';
import authRouter from './src/routes/auth.js';
import booksRouter from './src/routes/books.js';
import reviewsRouter from './src/routes/reviews.js';
import usersRouter from './src/routes/users.js';
import statsRouter from './src/routes/stats.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/books', booksRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/users', usersRouter);
app.use('/api/stats', statsRouter);

// Root
app.get('/', (req, res) => {
  res.json({ message: 'Book Review Platform API' });
});

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connect();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();


