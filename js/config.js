/**
 * Student Placement Preparation Portal
 * js/config.js - Shared Environment-Aware Frontend API Configuration
 *
 * Security & Deployment Design:
 * - Zero secrets, credentials, or tokens are stored here.
 * - Uses http://localhost:5000/api automatically during local development.
 * - Supports configuring PRODUCTION_API_URL (or runtime window.API_BASE_URL /
 *   <meta name="preplaunch-api-url">) when deploying static frontend to GitHub Pages.
 * - Never invents a production URL or silently falls back to localhost in production.
 */

(function (root) {
  const LOCAL_API_URL = 'http://localhost:5000/api';
  const PRODUCTION_API_URL = 'https://student-placement-preparation-portal-3.onrender.com/api';

  const LOCAL_HOSTNAMES = new Set(['', 'localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]']);

  function isLocalHostname(hostname) {
    const normalized = String(hostname || '').trim().toLowerCase();
    return LOCAL_HOSTNAMES.has(normalized);
  }

  function normalizeApiBaseUrl(url) {
    if (typeof url !== 'string') return null;
    const trimmed = url.trim().replace(/\/+$/, '');
    if (!trimmed) return null;

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }
      return trimmed;
    } catch (e) {
      return null;
    }
  }

  function readMetaApiUrl() {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
      return '';
    }
    const meta = document.querySelector('meta[name="preplaunch-api-url"]');
    return meta && typeof meta.content === 'string' ? meta.content.trim() : '';
  }

  function resolveApiConfig(options = {}) {
    const hostname =
      options.hostname !== undefined
        ? String(options.hostname || '')
        : typeof window !== 'undefined' && window.location
          ? window.location.hostname
          : '';

    const isLocal = isLocalHostname(hostname);
    const environment = isLocal ? 'development' : 'production';

    const overrideRaw =
      options.overrideUrl !== undefined
        ? options.overrideUrl
        : typeof window !== 'undefined' && typeof window.API_BASE_URL === 'string'
          ? window.API_BASE_URL
          : '';

    if (typeof overrideRaw === 'string' && overrideRaw.trim().length > 0) {
      const normalized = normalizeApiBaseUrl(overrideRaw);
      if (!normalized) {
        return {
          environment,
          isLocal,
          apiBaseUrl: null,
          isConfigured: false,
          source: 'override',
          error: 'Configured API_BASE_URL is invalid. Please provide a valid http:// or https:// backend API URL.'
        };
      }
      return {
        environment,
        isLocal,
        apiBaseUrl: normalized,
        isConfigured: true,
        source: 'override',
        error: null
      };
    }

    const metaRaw = options.metaUrl !== undefined ? options.metaUrl : readMetaApiUrl();
    if (typeof metaRaw === 'string' && metaRaw.trim().length > 0) {
      const normalized = normalizeApiBaseUrl(metaRaw);
      if (!normalized) {
        return {
          environment,
          isLocal,
          apiBaseUrl: null,
          isConfigured: false,
          source: 'meta',
          error: 'Configured preplaunch-api-url meta tag is invalid. Expected a valid http:// or https:// URL.'
        };
      }
      return {
        environment,
        isLocal,
        apiBaseUrl: normalized,
        isConfigured: true,
        source: 'meta',
        error: null
      };
    }

    if (isLocal) {
      const localCandidate = options.localApiUrl !== undefined ? options.localApiUrl : LOCAL_API_URL;
      const normalizedLocal = normalizeApiBaseUrl(localCandidate) || LOCAL_API_URL;
      return {
        environment: 'development',
        isLocal: true,
        apiBaseUrl: normalizedLocal,
        isConfigured: true,
        source: 'local_default',
        error: null
      };
    }

    const prodCandidate = options.productionApiUrl !== undefined ? options.productionApiUrl : PRODUCTION_API_URL;
    if (typeof prodCandidate === 'string' && prodCandidate.trim().length > 0) {
      const normalizedProd = normalizeApiBaseUrl(prodCandidate);
      if (!normalizedProd) {
        return {
          environment: 'production',
          isLocal: false,
          apiBaseUrl: null,
          isConfigured: false,
          source: 'production_config',
          error: 'Configured PRODUCTION_API_URL in js/config.js is invalid. Please set a valid https:// backend API URL.'
        };
      }
      return {
        environment: 'production',
        isLocal: false,
        apiBaseUrl: normalizedProd,
        isConfigured: true,
        source: 'production_config',
        error: null
      };
    }

    return {
      environment: 'production',
      isLocal: false,
      apiBaseUrl: null,
      isConfigured: false,
      source: 'unconfigured',
      error:
        'Production backend API URL is not configured. Set PRODUCTION_API_URL in js/config.js (or window.API_BASE_URL) before using hosted pages.'
    };
  }

  const configApi = {
    LOCAL_API_URL,
    PRODUCTION_API_URL,
    isLocalHostname,
    normalizeApiBaseUrl,
    resolveApiConfig,
    getApiBaseUrl(options = {}) {
      return resolveApiConfig(options).apiBaseUrl;
    },
    isProductionConfigured(options = {}) {
      return resolveApiConfig(options).isConfigured;
    }
  };

  if (root) {
    root.PREPLAUNCH_CONFIG = configApi;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = configApi;
  }
})(typeof window !== 'undefined' ? window : globalThis);
