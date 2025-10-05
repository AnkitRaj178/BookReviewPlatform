#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting deployment preparation...\n');

// Check if vercel CLI is installed
try {
  execSync('vercel --version', { stdio: 'ignore' });
  console.log('✅ Vercel CLI is installed');
} catch (error) {
  console.log('❌ Vercel CLI not found. Installing...');
  try {
    execSync('npm install -g vercel', { stdio: 'inherit' });
    console.log('✅ Vercel CLI installed successfully');
  } catch (installError) {
    console.log('❌ Failed to install Vercel CLI. Please install manually: npm install -g vercel');
    process.exit(1);
  }
}

// Check if .env file exists
if (!fs.existsSync('.env')) {
  console.log('⚠️  .env file not found. Please create one based on env.example');
  console.log('   Required variables: MONGODB_URI, JWT_SECRET');
}

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm run install:all', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');
} catch (error) {
  console.log('❌ Failed to install dependencies');
  process.exit(1);
}

// Build frontend
console.log('\n🔨 Building frontend...');
try {
  execSync('npm run build:frontend', { stdio: 'inherit' });
  console.log('✅ Frontend built successfully');
} catch (error) {
  console.log('❌ Frontend build failed');
  process.exit(1);
}

console.log('\n🎉 Project is ready for deployment!');
console.log('\nNext steps:');
console.log('1. Set up environment variables in Vercel dashboard');
console.log('2. Run: vercel --prod');
console.log('3. Or connect your Git repository to Vercel for automatic deployments');
console.log('\n📖 See DEPLOYMENT.md for detailed instructions');
