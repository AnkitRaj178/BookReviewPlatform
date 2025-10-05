# Book Review Platform - Vercel Deployment Guide

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **MongoDB Atlas**: Set up a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
3. **Git Repository**: Push your code to GitHub, GitLab, or Bitbucket

## Environment Variables Setup

### 1. MongoDB Atlas Setup
1. Create a new cluster on MongoDB Atlas
2. Create a database user with read/write permissions
3. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
4. Get your connection string

### 2. Vercel Environment Variables
In your Vercel dashboard, go to your project settings and add these environment variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookreview?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=production
```

## Deployment Steps

### Option 1: Deploy via Vercel CLI
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

### Option 2: Deploy via Vercel Dashboard
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Vercel will automatically detect the configuration

## Project Structure for Vercel

```
BookReviewPlatform/
├── api/                    # Serverless API functions
│   ├── index.js           # Main API handler
│   ├── auth.js            # Authentication routes
│   ├── books.js           # Book management routes
│   ├── reviews.js         # Review routes
│   └── health.js          # Health check route
├── backend/               # Backend source code
│   └── src/
├── frontend/frontend/     # Frontend source code
│   ├── src/
│   ├── dist/             # Built frontend (auto-generated)
│   └── package.json
├── vercel.json           # Vercel configuration
├── package.json          # Root package.json
└── env.example           # Environment variables template
```

## Build Process

Vercel will automatically:
1. Install dependencies for both frontend and backend
2. Build the React frontend using Vite
3. Deploy API routes as serverless functions
4. Serve the frontend as static files

## API Endpoints

After deployment, your API will be available at:
- `https://your-domain.vercel.app/api/health` - Health check
- `https://your-domain.vercel.app/api/auth/signup` - User registration
- `https://your-domain.vercel.app/api/auth/login` - User login
- `https://your-domain.vercel.app/api/books` - Book management
- `https://your-domain.vercel.app/api/reviews` - Review management

## Troubleshooting

### Common Issues:

1. **Build Failures**: Check that all dependencies are properly installed
2. **Database Connection**: Verify MongoDB URI and network access
3. **CORS Issues**: The API includes CORS middleware for cross-origin requests
4. **Environment Variables**: Ensure all required variables are set in Vercel

### Local Development:
```bash
# Install all dependencies
npm run install:all

# Start development servers
npm run dev
```

## Production Considerations

1. **Database**: Use MongoDB Atlas for production database
2. **Security**: Use strong JWT secrets and secure MongoDB credentials
3. **Performance**: Vercel automatically optimizes and caches static assets
4. **Monitoring**: Use Vercel's built-in analytics and monitoring

## Support

For issues with:
- **Vercel**: Check [Vercel documentation](https://vercel.com/docs)
- **MongoDB**: Check [MongoDB Atlas documentation](https://docs.atlas.mongodb.com)
- **This Project**: Check the code comments and error logs
