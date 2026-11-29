/**
 * Student Placement Preparation Portal
 * js/api.js - Centralized Frontend API Client
 *
 * Responsibilities:
 * - Centralizes HTTP requests to the backend server (default: http://localhost:5000/api)
 * - Automatically injects JWT Bearer token into Authorization header
 * - Handles JSON serialization and parsing
 * - Handles HTTP status codes and detailed backend error messages
 * - Gracefully captures network disconnects and server outages
 * - Handles 401 Unauthorized responses consistently by invalidating expired sessions
 * - Ensures security: never prints passwords or JWT tokens to the console
 */

const DEFAULT_API_BASE_URL = 'http://localhost:5000/api';
const AUTH_TOKEN_KEY = 'placement_auth_token';
const AUTH_USER_KEY = 'placement_current_user';

const api = {
  /**
   * Get configured base URL
   */
  getBaseUrl() {
    if (typeof window !== 'undefined' && window.API_BASE_URL) {
      return window.API_BASE_URL;
    }
    return DEFAULT_API_BASE_URL;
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
    const baseUrl = this.getBaseUrl();
    const url = endpoint.startsWith('http')
      ? endpoint
      : `${baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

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
      // Differentiate between HTTP response errors and network connectivity failures
      if (err.status !== undefined) {
        throw err;
      }

      // Network connection error (server offline, port blocked, or no connection)
      const networkError = new Error(
        'Unable to connect to the backend server. Please verify that the API server is running on http://localhost:5000.'
      );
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
