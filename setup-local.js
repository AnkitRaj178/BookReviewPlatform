#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up local environment...\n');

// Create .env file for backend
const envContent = `# Database - Using local MongoDB for development
MONGODB_URI=mongodb://127.0.0.1:27017/bookreview

# JWT Secret - Use a secure random string
JWT_SECRET=your-super-secret-jwt-key-for-development-only

# Environment
NODE_ENV=development`;

const envPath = path.join(__dirname, '.env');

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env file with local MongoDB configuration');
} else {
  console.log('✅ .env file already exists');
}

console.log('\n📋 Environment Variables Set:');
console.log('   MONGODB_URI=mongodb://127.0.0.1:27017/bookreview');
console.log('   JWT_SECRET=your-super-secret-jwt-key-for-development-only');
console.log('   NODE_ENV=development');

console.log('\n⚠️  Make sure MongoDB is running locally!');
console.log('   - Install MongoDB Community Server');
console.log('   - Start MongoDB service');
console.log('   - Or use MongoDB Atlas with a connection string');

console.log('\n🚀 Ready to start development servers!');
console.log('   Run: npm run dev');
