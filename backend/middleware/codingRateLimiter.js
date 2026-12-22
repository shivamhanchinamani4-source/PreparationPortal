const rateLimit = require('express-rate-limit');

/**
 * Production Proxy Consideration:
 * Both limiters use express-rate-limit's default req.ip key generator.
 * If deployed behind a trusted reverse proxy (Nginx, Cloudflare, ALB), enable the exact
 * proxy hop count via `app.set('trust proxy', 1)` in backend/server.js so rate limits
 * track real client IPs instead of the proxy address. Do NOT enable `trust proxy` on
 * direct/unproxied servers, or clients could spoof X-Forwarded-For headers.
 */

/**
 * Rate limiter for dry-running code against sample test cases (/api/coding/run)
 * Max 10 executions per minute per client
 */
const runCodeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many code run requests. Please wait a minute before trying again.'
  }
});

/**
 * Rate limiter for submitting solutions against hidden test cases (/api/coding/submit)
 * Max 5 submissions per minute per client to prevent spam and brute-force attacks
 */
const submitCodeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many code submissions. Please wait a minute before submitting again.'
  }
});

module.exports = {
  runCodeLimiter,
  submitCodeLimiter
};
