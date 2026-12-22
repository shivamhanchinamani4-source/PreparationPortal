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
const interviewRoutes = require('./routes/interviewRoutes');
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

const VERIFIED_GITHUB_PAGES_ORIGIN = 'https://shivamhanchinamani4-source.github.io';

/**
 * Parses comma-separated exact origins from CORS_ORIGINS without allowing wildcards.
 */
const parseConfiguredOrigins = (rawOrigins = process.env.CORS_ORIGINS) => {
  const allowed = new Set([VERIFIED_GITHUB_PAGES_ORIGIN]);
  if (typeof rawOrigins !== 'string' || rawOrigins.trim() === '') {
    return allowed;
  }

  for (const entry of rawOrigins.split(',')) {
    const trimmed = entry.trim().replace(/\/+$/, '');
    if (!trimmed || trimmed.includes('*')) continue;
    try {
      const parsed = new URL(trimmed);
      if ((parsed.protocol === 'http:' || parsed.protocol === 'https:') && parsed.origin === trimmed) {
        allowed.add(parsed.origin);
      }
    } catch {
      // Skip malformed origin entry silently
    }
  }
  return allowed;
};

/**
 * Exact-origin CORS check.
 * Localhost origins are permitted strictly in non-production development mode.
 */
const isAllowedOrigin = (origin, options = {}) => {
  if (!origin) return true; // Non-browser tools, curl, and direct health checks

  const nodeEnv = options.nodeEnv !== undefined ? options.nodeEnv : process.env.NODE_ENV;
  const isProduction = nodeEnv === 'production';
  const configuredAllowed = parseConfiguredOrigins(
    options.corsOrigins !== undefined ? options.corsOrigins : process.env.CORS_ORIGINS
  );

  if (configuredAllowed.has(origin)) {
    return true;
  }

  if (!isProduction) {
    try {
      const parsed = new URL(origin);
      if (
        parsed.protocol === 'http:' &&
        (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') &&
        parsed.origin === origin
      ) {
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
};

const app = express();

// Middleware
// Proxy note: Keep 'trust proxy' disabled unless deployed behind a verified reverse proxy
// (e.g. Nginx/Cloudflare/ALB) so req.ip cannot be spoofed via X-Forwarded-For by clients.
app.use(cors({
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }
    const corsError = new Error('Origin not allowed by CORS policy.');
    corsError.statusCode = 403;
    corsError.isCorsError = true;
    return callback(corsError);
  }
}));
// Allow up to 256 KB JSON payloads so valid coding requests carrying up to 64 KB source code
// plus 64 KB stdin (and JSON escaping/metadata) pass cleanly before controller byte checks.
app.use(express.json({ limit: '256kb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/aptitude', aptitudeRoutes);
app.use('/api/technical', technicalRoutes);
app.use('/api/coding', codingRoutes);
app.use('/api/interview', interviewRoutes);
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

/**
 * Centralized Express error-handling middleware.
 * Catches body-parser malformed JSON, payload-too-large errors, and unexpected failures
 * without exposing stack traces, filesystem paths, internal URLs, or environment secrets.
 */
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Handle malformed JSON request bodies
  if (err && (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400 && 'body' in err))) {
    console.warn(`Malformed JSON payload rejected [${req.method} ${req.originalUrl}]`);
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request payload.'
    });
  }

  // Handle request bodies exceeding express.json({ limit })
  if (err && (err.type === 'entity.too.large' || err.status === 413 || err.statusCode === 413)) {
    console.warn(`Oversized payload rejected [${req.method} ${req.originalUrl}]`);
    return res.status(413).json({
      success: false,
      message: 'Request payload exceeds the maximum allowed size.'
    });
  }

  const statusCode = Number.isInteger(err?.statusCode)
    ? err.statusCode
    : Number.isInteger(err?.status)
      ? err.status
      : 500;

  // Log safe diagnostic metadata server-side only (never log request bodies, auth headers, passwords, JWTs, or env vars)
  console.error(`Request error [${req.method} ${req.originalUrl}] (${statusCode}): ${err?.name || 'Error'}`);

  if (err && err.isCorsError) {
    return res.status(403).json({
      success: false,
      message: 'Origin not allowed by CORS policy.'
    });
  }

  if (statusCode >= 400 && statusCode < 500) {
    return res.status(statusCode).json({
      success: false,
      message: 'Bad request.'
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Internal server error.'
  });
});

// Start server when executed directly (allows safe app import in tests without rebinding PORT)
if (require.main === module) {
  // Connect to MongoDB on standalone boot
  connectDB();

  app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 Student Placement Portal API Server is running`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔐 Auth API: http://localhost:${PORT}/api/auth`);
    console.log(`👑 Admin API: http://localhost:${PORT}/api/admin`);
    console.log(`💻 Coding API: http://localhost:${PORT}/api/coding`);
    console.log(`🎯 Interview API: http://localhost:${PORT}/api/interview`);
    console.log(`🛡️  JWT Security: Configured`);
    console.log(`=================================================`);
  });
}

module.exports = { app, isAllowedOrigin, parseConfiguredOrigins, VERIFIED_GITHUB_PAGES_ORIGIN };
