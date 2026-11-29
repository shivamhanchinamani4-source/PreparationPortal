const mongoose = require('mongoose');

/**
 * Connect to MongoDB safely using mongoose.
 * Will only attempt connection if MONGODB_URI is provided in environment variables.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri === 'your_mongodb_connection_string_here') {
    console.log('ℹ️  MongoDB URI is not set in .env. Skipping database connection.');
    console.log('👉 To connect, add your MONGODB_URI to backend/.env and restart the server.');
    return;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Do not exit process in development so server can still serve health/mock endpoints
  }
};

module.exports = connectDB;
