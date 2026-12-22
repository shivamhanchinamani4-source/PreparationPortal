/**
 * Student Placement Preparation Portal
 * js/api.js - Centralized Frontend API Client
 *
 * Responsibilities:
 * - Resolves environment-aware API base URL via js/config.js (local dev: http://localhost:5000/api)
 * - Automatically injects JWT Bearer token into Authorization header
 * - Handles JSON serialization and parsing
 * - Handles HTTP status codes, missing production config errors, and backend error messages
 * - Gracefully captures network disconnects and server outages
 * - Handles 401 Unauthorized responses consistently by invalidating expired sessions
 * - Ensures security: never prints passwords or JWT tokens to the console
 */

const AUTH_TOKEN_KEY = 'placement_auth_token';
const AUTH_USER_KEY = 'placement_current_user';

function getConfigHelper() {
  if (typeof window !== 'undefined' && window.PREPLAUNCH_CONFIG) {
    return window.PREPLAUNCH_CONFIG;
  }
  if (typeof require === 'function') {
    try {
      return require('./config.js');
    } catch (e) {
      return null;
    }
  }
  return null;
}

const api = {
  /**
   * Inspect full environment API configuration state
   */
  resolveConfig(options = {}) {
    const configHelper = getConfigHelper();
    if (configHelper && typeof configHelper.resolveApiConfig === 'function') {
      return configHelper.resolveApiConfig(options);
    }

    // Minimal safe fallback only if js/config.js failed to load directly
    const hostname =
      options.hostname !== undefined
        ? String(options.hostname || '')
        : typeof window !== 'undefined' && window.location
          ? window.location.hostname
          : '';
    const isLocal = !hostname || ['localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]'].includes(hostname.toLowerCase());
    if (typeof window !== 'undefined' && typeof window.API_BASE_URL === 'string' && window.API_BASE_URL.trim()) {
      return {
        environment: isLocal ? 'development' : 'production',
        isLocal,
        apiBaseUrl: window.API_BASE_URL.trim().replace(/\/+$/, ''),
        isConfigured: true,
        source: 'override',
        error: null
      };
    }
    if (isLocal) {
      return {
        environment: 'development',
        isLocal: true,
        apiBaseUrl: 'http://localhost:5000/api',
        isConfigured: true,
        source: 'local_default',
        error: null
      };
    }
    return {
      environment: 'production',
      isLocal: false,
      apiBaseUrl: null,
      isConfigured: false,
      source: 'unconfigured',
      error: 'Production backend API URL is not configured. Ensure js/config.js is loaded and PRODUCTION_API_URL is set.'
    };
  },

  /**
   * Get configured base URL or throw a configuration error if production URL is missing
   */
  getBaseUrl(options = {}) {
    const cfg = this.resolveConfig(options);
    if (!cfg.isConfigured || !cfg.apiBaseUrl) {
      const configError = new Error(
        cfg.error || 'Backend API URL is not configured for this environment.'
      );
      configError.isConfigError = true;
      configError.status = 0;
      configError.environment = cfg.environment;
      throw configError;
    }
    return cfg.apiBaseUrl;
  },

  /**
   * Retrieve active JWT token from storage
   */
  getToken() {
    try {
      return localStorage.getItem(AUTH_TOKEN_KEY) || null;
    } catch (e) {
      return null;
    }
  },

  /**
   * Set or remove JWT token in storage
   */
  setToken(token) {
    try {
      if (token) {
        localStorage.setItem(AUTH_TOKEN_KEY, token);
      } else {
        localStorage.removeItem(AUTH_TOKEN_KEY);
      }
    } catch (e) {
      console.error('Storage write error for auth token');
    }
  },

  /**
   * Retrieve active student profile from storage
   */
  getUser() {
    try {
      const data = localStorage.getItem(AUTH_USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  /**
   * Set active student profile in storage (passwords must never be stored)
   */
  setUser(user) {
    try {
      if (user) {
        // Sanitize: ensure no password property can ever be stored in localStorage
        const sanitized = { ...user };
        delete sanitized.password;
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(sanitized));
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
      }
    } catch (e) {
      console.error('Storage write error for student user profile');
    }
  },

  /**
   * Set complete student authentication session
   */
  setSession(token, user) {
    this.setToken(token);
    this.setUser(user);
    if (typeof window !== 'undefined' && typeof window.renderNavAuth === 'function') {
      window.renderNavAuth();
    }
  },

  /**
   * Clear authentication session (token and user data)
   */
  clearSession() {
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    } catch (e) {
      // Ignore
    }
    if (typeof window !== 'undefined' && typeof window.renderNavAuth === 'function') {
      window.renderNavAuth();
    }
  },

  /**
   * Check if user is currently authenticated with a token
   */
  isAuthenticated() {
    return Boolean(this.getToken());
  },

  /**
   * Core request dispatcher with automatic JWT attachment and error handling
   *
   * @param {string} endpoint - API path (e.g. '/auth/login' or full URL)
   * @param {object} options - Fetch options (method, headers, body, etc.)
   */
  async request(endpoint, options = {}) {
    const cfg = this.resolveConfig();
    const url = endpoint.startsWith('http')
      ? endpoint
      : `${this.getBaseUrl()}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };

    // Attach JWT bearer token if available
    const token = this.getToken();
    if (token && !headers['Authorization']) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers
    };

    try {
      const response = await fetch(url, config);

      let data;
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        data = { success: response.ok, message: text };
      }

      // Handle 401 Unauthorized responses consistently
      if (response.status === 401) {
        const isAuthEndpoint = endpoint.includes('/auth/login') || endpoint.includes('/auth/register');
        // Only clear session if this is an authenticated route (not login attempt with bad credentials)
        if (!isAuthEndpoint && token) {
          this.clearSession();
          if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
            window.showToast('Your session has expired. Please sign in again.', 'warning');
          }
        }
      }

      if (!response.ok) {
        const message = data && data.message ? data.message : `HTTP ${response.status} Request failed`;
        const error = new Error(message);
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (err) {
      // Preserve intentional request aborts, config errors, and HTTP response errors
      if (err && (err.name === 'AbortError' || err.isConfigError || err.status !== undefined)) {
        throw err;
      }

      // Network connection error (server offline, port blocked, or no connection)
      const message = cfg.isLocal
        ? 'Unable to connect to the backend server. Please verify that the API server is running on http://localhost:5000.'
        : 'Unable to connect to the configured backend API server. Please verify that the backend service is online.';
      const networkError = new Error(message);
      networkError.isNetworkError = true;
      networkError.status = 0;
      throw networkError;
    }
  },

  /**
   * Helper for HTTP GET requests
   */
  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  },

  /**
   * Helper for HTTP POST requests
   */
  post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  },

  /**
   * Helper for HTTP PUT requests
   */
  put(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  },

  /**
   * Helper for HTTP DELETE requests
   */
  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
};

// Expose globally in browser environment
if (typeof window !== 'undefined') {
  window.api = api;
}

// Support CommonJS export for automated Node tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
