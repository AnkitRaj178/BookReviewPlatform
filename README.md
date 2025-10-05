# Book Review Platform

A full-stack web application for managing and reviewing books, built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Sign up and login with JWT tokens
- **Book Management**: Add, edit, delete, and view books
- **Review System**: Rate and review books
- **Responsive Design**: Modern UI with dark mode support
- **Real-time Updates**: Dynamic content loading

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Deployment
- Vercel (Frontend + API)
- MongoDB Atlas (Database)

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd BookReviewPlatform
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   Edit `.env` with your MongoDB URI and JWT secret.

4. **Start development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend on http://localhost:5173
   - Backend on http://localhost:5000

## Project Structure

```
BookReviewPlatform/
├── api/                    # Vercel serverless functions
│   ├── index.js           # Main API handler
│   ├── auth.js            # Authentication routes
│   ├── books.js           # Book management routes
│   ├── reviews.js         # Review routes
│   └── health.js          # Health check route
├── backend/               # Backend source code
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Custom middleware
│   │   ├── models/        # Database models
│   │   └── routes/        # API routes
│   └── server.js          # Express server
├── frontend/frontend/     # Frontend source code
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React context providers
│   │   ├── pages/         # Page components
│   │   └── utils/         # Utility functions
│   ├── dist/             # Built frontend (auto-generated)
│   └── package.json
├── vercel.json           # Vercel configuration
├── package.json          # Root package.json
└── DEPLOYMENT.md         # Deployment guide
```

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only frontend
- `npm run dev:backend` - Start only backend
- `npm run build` - Build frontend for production
- `npm run install:all` - Install all dependencies
- `npm run deploy` - Run deployment preparation script

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book (protected)
- `PUT /api/books/:id` - Update book (protected)
- `DELETE /api/books/:id` - Delete book (protected)

### Reviews
- `GET /api/reviews/book/:bookId` - Get reviews for a book
- `GET /api/reviews/book/:bookId/average` - Get average rating
- `POST /api/reviews` - Create review (protected)
- `PUT /api/reviews/:id` - Update review (protected)
- `DELETE /api/reviews/:id` - Delete review (protected)

### Health
- `GET /api/health` - Health check

## Deployment

This project is configured for deployment on Vercel. See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Quick Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Set environment variables** in Vercel dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookreview
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues:
1. Check the [DEPLOYMENT.md](DEPLOYMENT.md) for deployment issues
2. Review the code comments
3. Check the browser console and server logs
4. Create an issue in the repository
