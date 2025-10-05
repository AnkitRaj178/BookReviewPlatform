import mongoose from 'mongoose';

export async function connect() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bookreview';
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    autoIndex: true,
  });
  console.log('Connected to MongoDB');
}


