const path = require('path');
// Load environment variables from backend/.env regardless of current working directory
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const aptitudeRoutes = require('./routes/aptitudeRoutes');
const technicalRoutes = require('./routes/technicalRoutes');
const codingRoutes = require('./routes/codingRoutes');
const adminRoutes = require('./routes/adminRoutes');

/**
 * Validates JWT_SECRET configuration on server startup.
 * In production, strictly prevents server boot if JWT_SECRET is missing or weak.
 */
const validateJwtConfig = () => {
  const secret = process.env.JWT_SECRET;
  const isProduction = process.env.NODE_ENV === 'production';
  const weakPlaceholders = [
    'your_jwt_secret_key_here',
    'secret',
    'jwt_secret',
    '123456',
    'password',
    'default_secret',
    'changeme'
  ];

  if (!secret || secret.trim() === '') {
    const errorMsg = 'CRITICAL SECURITY ERROR: JWT_SECRET is not configured in backend/.env';
    if (isProduction) {
      console.error(`❌ ${errorMsg}. Server startup aborted in production.`);
      process.exit(1);
    } else {
      console.warn(`⚠️  ${errorMsg}. Authentication will be disabled until a secret is configured.`);
    }
    return;
  }

  const trimmed = secret.trim();
  const isTooShort = trimmed.length < 32;
  const isKnownPlaceholder = weakPlaceholders.includes(trimmed.toLowerCase());

  if (isProduction && (isTooShort || isKnownPlaceholder)) {
    console.error('❌ CRITICAL SECURITY ERROR: JWT_SECRET in production is weak or a known placeholder.');
    console.error('❌ Production requires a cryptographically strong secret of at least 32 characters.');
    process.exit(1);
  } else if (isTooShort || isKnownPlaceholder) {
    console.warn('⚠️  SECURITY WARNING: JWT_SECRET is short or uses a placeholder. Use at least 32 characters for secure deployments.');
  }
};

// Execute security validation
validateJwtConfig();

const app = express();

// Safe database connection initialization (only connects when MONGODB_URI is provided)
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/aptitude', aptitudeRoutes);
app.use('/api/technical', technicalRoutes);
app.use('/api/coding', codingRoutes);
app.use('/api/admin', adminRoutes);

// Port configuration
const PORT = process.env.PORT || 5000;

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Placement Portal API is running'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 Student Placement Portal API Server is running`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth API: http://localhost:${PORT}/api/auth`);
  console.log(`👑 Admin API: http://localhost:${PORT}/api/admin`);
  console.log(`💻 Coding API: http://localhost:${PORT}/api/coding`);
  console.log(`🛡️  JWT Security: Configured`);
  console.log(`=================================================`);
});
