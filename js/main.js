/**
 * Student Placement Preparation Portal
 * js/main.js - Global App Engine, Storage Helpers, Navbar Controller & Toasts
 */

const STORAGE_KEYS = {
  USER: 'placement_current_user',
  TOKEN: 'placement_auth_token',
  USERS: 'placement_users_db',
  PROGRESS: 'placement_user_progress',
  SETTINGS: 'placement_settings',
  RESUME: 'placement_resume_data',
  BOOKMARKS: 'placement_interview_bookmarks'
};

// ==========================================
// 1. LOCAL STORAGE & DATA INITIALIZATION
// ==========================================
function getStoredData(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error('LocalStorage read error for key:', key, e);
    return fallback;
  }
}

function setStoredData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('LocalStorage write error for key:', key, e);
  }
}

// Initial progress schema
function getInitialProgress() {
  return {
    aptitude: {
      attempted: 0,
      correct: 0,
      incorrect: 0,
      byCategory: {
        "Quantitative Aptitude": { attempted: 0, correct: 0 },
        "Logical Reasoning": { attempted: 0, correct: 0 },
        "Verbal Ability": { attempted: 0, correct: 0 },
        "Data Interpretation": { attempted: 0, correct: 0 },
        "Analytical Ability": { attempted: 0, correct: 0 }
      }
    },
    coding: {
      attempted: 0,
      solved: 0,
      bySubject: {
        c_programming: 0,
        cpp: 0,
        java: 0,
        python: 0,
        dbms: 0,
        cse_subjects: 0,
        sql_practice: 0
      }
    },
    interview: {
      readQuestions: [],
      bookmarks: []
    },
    streak: {
      count: 1,
      lastActiveDate: new Date().toISOString().split('T')[0]
    },
    dailyGoals: {
      date: new Date().toISOString().split('T')[0],
      aptitudeTarget: 10,
      aptitudeDone: 0,
      codingTarget: 2,
      codingDone: 0,
      interviewTarget: 3,
      interviewDone: 0
    },
    testHistory: []
  };
}

function getUserProgress() {
  let progress = getStoredData(STORAGE_KEYS.PROGRESS);
  if (!progress) {
    progress = getInitialProgress();
    setStoredData(STORAGE_KEYS.PROGRESS, progress);
  }
  return progress;
}

function saveUserProgress(progress) {
  setStoredData(STORAGE_KEYS.PROGRESS, progress);
}

// Check and update daily learning streak
function updateStreak() {
  const progress = getUserProgress();
  const today = new Date().toISOString().split('T')[0];
  const lastActive = progress.streak?.lastActiveDate;

  if (!lastActive) {
    progress.streak = { count: 1, lastActiveDate: today };
  } else if (lastActive !== today) {
    const lastDate = new Date(lastActive);
    const currentDate = new Date(today);
    const diffDays = Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      progress.streak.count = (progress.streak.count || 0) + 1;
    } else if (diffDays > 1) {
      progress.streak.count = 1; // streak broke
    }
    progress.streak.lastActiveDate = today;
  }

  // Check daily goals date reset
  if (progress.dailyGoals?.date !== today) {
    progress.dailyGoals = {
      date: today,
      aptitudeTarget: 10,
      aptitudeDone: 0,
      codingTarget: 2,
      codingDone: 0,
      interviewTarget: 3,
      interviewDone: 0
    };
  }

  saveUserProgress(progress);
}

// ==========================================
// 2. AUTH STATE & USER SESSION
// ==========================================
function getCurrentUser() {
  if (typeof window !== 'undefined' && window.api && typeof window.api.getUser === 'function') {
    return window.api.getUser();
  }
  return getStoredData(STORAGE_KEYS.USER, null);
}

function setCurrentUser(user, token = null) {
  if (typeof window !== 'undefined' && window.api) {
    if (token) {
      window.api.setToken(token);
    }
    window.api.setUser(user);
  } else {
    if (user) {
      const sanitized = { ...user };
      delete sanitized.password;
      setStoredData(STORAGE_KEYS.USER, sanitized);
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
    if (token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    }
  }
  renderNavAuth();
}

function logoutUser() {
  if (typeof window !== 'undefined' && window.api && typeof window.api.clearSession === 'function') {
    window.api.clearSession();
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  }
  showToast('Logged out successfully', 'info');
  renderNavAuth();
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
}

// Default storage migration: ensure no plain passwords are stored in localStorage
function ensureDefaultUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (raw) {
      // Strip passwords if legacy mock users existed in localStorage
      const users = JSON.parse(raw);
      if (Array.isArray(users)) {
        const cleaned = users.map(u => {
          const copy = { ...u };
          delete copy.password;
          return copy;
        });
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(cleaned));
      }
    }
  } catch (e) {
    // Ignore migration cleanup
  }
}

// ==========================================
// 3. TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const allowedTypes = ['info', 'success', 'error', 'warning'];
  const safeType = allowedTypes.includes(type) ? type : 'info';

  const toast = document.createElement('div');
  toast.className = `toast toast-${safeType}`;

  let icon = 'ℹ️';
  if (safeType === 'success') icon = '✅';
  if (safeType === 'error') icon = '❌';
  if (safeType === 'warning') icon = '⚠️';

  const iconSpan = document.createElement('span');
  iconSpan.textContent = icon;
  const msgSpan = document.createElement('span');
  msgSpan.textContent = String(message ?? '');

  toast.appendChild(iconSpan);
  toast.appendChild(document.createTextNode(' '));
  toast.appendChild(msgSpan);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      if (typeof toast.remove === 'function') toast.remove();
    }, 300);
  }, 3200);
}

// ==========================================
// 4. NAVBAR CONTROLLER
// ==========================================
function escapeNavText(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderNavAuth() {
  const authContainer = document.getElementById('navAuth');
  if (!authContainer) return;

  const user = getCurrentUser();
  if (user) {
    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'ST';
    const targetDashboard = user.role === 'admin' ? 'admin-dashboard.html' : 'dashboard.html';
    const badgeLabel = user.role === 'admin' ? '👑 Admin' : (user.name ? user.name.trim().split(/\s+/)[0] : 'Student');
    authContainer.innerHTML = `
      <a href="${targetDashboard}" class="user-badge" title="Go to ${user.role === 'admin' ? 'Admin ' : ''}Dashboard">
        <div class="user-avatar-mini">${escapeNavText(initials)}</div>
        <span class="user-badge-name">${escapeNavText(badgeLabel)}</span>
      </a>
      <button class="btn btn-sm btn-secondary" onclick="logoutUser()">Logout</button>
    `;
  } else {
    authContainer.innerHTML = `
      <a href="login.html" class="btn btn-sm btn-outline">Login</a>
      <a href="register.html" class="btn btn-sm btn-primary">Sign Up</a>
    `;
  }
}

function initNavigation() {
  renderNavAuth();

  // Mobile menu toggle
  const toggleBtn = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
    });
  }

  // Highlight active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Format duration helper (seconds -> MM:SS)
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Initialize on DOM load
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    ensureDefaultUsers();
    updateStreak();
    initNavigation();
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    showToast,
    renderNavAuth,
    escapeNavText
  };
}
