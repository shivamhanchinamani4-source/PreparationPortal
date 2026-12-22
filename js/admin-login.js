/**
 * Student Placement Preparation Portal
 * js/admin-login.js - Administrator Authentication Controller
 *
 * Security Principles:
 * - Uses existing backend login API (/api/auth/login).
 * - Enforces server-side verification of role === 'admin'.
 * - If a student attempts to log in via the admin portal, they are blocked from the admin console
 *   and safely routed to their student dashboard.
 * - Passwords are never stored in localStorage or logged anywhere.
 * - Sessions are securely saved via window.api.setSession().
 */

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    // If an administrator is already logged in, redirect straight to admin dashboard
    const currentUser = window.api ? window.api.getUser() : null;
    const token = window.api ? window.api.getToken() : null;

    if (token && currentUser) {
      if (currentUser.role === 'admin') {
        window.location.replace('admin-dashboard.html');
        return;
      }
    }
  });
}

/**
 * Handle administrative authentication
 */
async function handleAdminLogin(e) {
  e.preventDefault();

  const emailInput = document.getElementById('adminEmail');
  const passwordInput = document.getElementById('adminPassword');
  const submitBtn = document.getElementById('adminLoginBtn');
  const alertBox = document.getElementById('adminLoginAlert');

  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value : '';

  if (alertBox) {
    alertBox.style.display = 'none';
    alertBox.className = 'alert';
    alertBox.textContent = '';
  }

  if (!email || !password) {
    showAdminAlert('Please provide both administrator email and password.', 'error');
    return;
  }

  const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Verify & Sign In &rarr;';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Verifying Credentials...';
  }

  try {
    // 1. Authenticate using backend REST API
    const loginRes = await window.api.post('/auth/login', {
      email,
      password
    });

    if (!loginRes || !loginRes.token || !loginRes.user) {
      throw new Error(loginRes?.message || 'Authentication failed. Please verify credentials.');
    }

    const { token, user } = loginRes;

    // 2. Strict Role Verification
    if (user.role !== 'admin') {
      // If student logs in on the admin page, do not grant admin access
      if (typeof showToast === 'function') {
        showToast('Student account detected. Redirecting to Student Dashboard...', 'info');
      }
      showAdminAlert('Notice: This account has student privileges. Redirecting you to the student portal...', 'info');

      // Store student session and redirect to student dashboard
      window.api.setSession(token, user);
      setTimeout(() => {
        window.location.replace('dashboard.html');
      }, 1200);
      return;
    }

    // 3. User is verified administrator: store session safely
    window.api.setSession(token, user);

    if (typeof showToast === 'function') {
      showToast(`Welcome Administrator, ${user.name || 'Admin'}!`, 'success');
    }

    // Redirect to Admin Dashboard
    setTimeout(() => {
      window.location.replace('admin-dashboard.html');
    }, 700);

  } catch (error) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
    const errMsg = error.message || 'Invalid administrator email or password';
    showAdminAlert(errMsg, 'error');
  }
}

/**
 * Display alert banner inside admin login card
 */
function showAdminAlert(message, type = 'error') {
  const alertBox = document.getElementById('adminLoginAlert');
  const allowedTypes = ['error', 'info', 'success', 'warning'];
  const safeType = allowedTypes.includes(type) ? type : 'error';

  if (!alertBox) {
    if (typeof showToast === 'function') {
      showToast(message, safeType);
    }
    return;
  }

  alertBox.className = `alert alert-${safeType}`;
  alertBox.style.display = 'block';

  if (typeof alertBox.replaceChildren === 'function') {
    alertBox.replaceChildren();
  } else {
    alertBox.textContent = '';
  }

  const label = document.createElement('strong');
  label.textContent = safeType === 'error' ? '❌ Access Denied:' : 'ℹ️ Notice:';
  alertBox.appendChild(label);
  alertBox.appendChild(document.createTextNode(` ${String(message ?? '')}`));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    showAdminAlert,
    handleAdminLogin
  };
}
