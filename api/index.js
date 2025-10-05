import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connect } from '../backend/src/config/db.js';
import healthRouter from './health.js';
import authRouter from './auth.js';
import booksRouter from './books.js';
import reviewsRouter from './reviews.js';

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

// Root
app.get('/', (req, res) => {
  res.json({ message: 'Book Review Platform API' });
});

// Connect to database
connect().catch(console.error);

export default app;
