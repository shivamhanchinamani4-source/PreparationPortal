/**
 * Student Placement Preparation Portal
 * js/auth.js - Student Registration & Login Controller
 *
 * Connected directly to backend REST endpoints:
 * - Registration: POST /api/auth/register (followed by optional profile setup)
 * - Authentication: POST /api/auth/login
 * - Session storage: JWT token + sanitized student profile
 * - Strict security: Passwords are never stored in localStorage or logged to console
 */

/**
 * Handle student registration submission
 */
async function handleRegister(e) {
  e.preventDefault();

  const nameInput = document.getElementById('regName');
  const emailInput = document.getElementById('regEmail');
  const passwordInput = document.getElementById('regPassword');
  const collegeInput = document.getElementById('regCollege');
  const branchInput = document.getElementById('regBranch');
  const gradYearInput = document.getElementById('regGradYear');
  const submitBtn = e.target.querySelector('button[type="submit"]');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value : '';
  const college = collegeInput ? collegeInput.value.trim() : '';
  const branch = branchInput ? branchInput.value : '';
  const gradYear = gradYearInput ? gradYearInput.value : '';

  if (!name || !email || !password || !college || !branch || !gradYear) {
    showToast('Please fill in all mandatory fields', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('Password must be at least 6 characters long', 'warning');
    return;
  }

  // Branch mapping to standard backend supported branch code
  const branchCodeMap = {
    'Computer Science & Engineering': 'CSE',
    'Information Technology': 'ISE',
    'Electronics & Communication': 'ECE',
    'Electrical & Electronics': 'EEE',
    'Mechanical Engineering': 'Mechanical',
    'Civil Engineering': 'Civil',
    'MCA / Other': 'CSE'
  };
  const normalizedBranch = branchCodeMap[branch] || 'CSE';

  const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Complete Registration &rarr;';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Creating Account...';
  }

  try {
    // 1. Register student in backend database
    const regRes = await window.api.post('/auth/register', {
      name,
      email,
      password
    });

    if (!regRes || !regRes.token) {
      throw new Error(regRes?.message || 'Registration failed to return an authentication token');
    }

    // 2. Save token and basic user details in session
    const studentUser = {
      ...regRes.user,
      college,
      branch: normalizedBranch,
      gradYear
    };

    window.api.setSession(regRes.token, studentUser);

    // 3. Attempt to initialize student profile metadata on the server (non-blocking)
    try {
      await window.api.put('/student/profile', {
        branch: normalizedBranch,
        college,
        semester: 6
      });
    } catch (profileErr) {
      // Non-fatal if profile update encounters minor error
    }

    showToast('Registration successful! Redirecting to Dashboard...', 'success');

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 900);
  } catch (err) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
    showToast(err.message || 'Registration failed. Please try again.', 'error');
  }
}

/**
 * Handle student login submission
 */
async function handleLogin(e) {
  e.preventDefault();

  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const submitBtn = e.target.querySelector('button[type="submit"]');

  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value : '';

  if (!email || !password) {
    showToast('Please enter both email and password', 'error');
    return;
  }

  const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Sign In to Portal &rarr;';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Signing In...';
  }

  try {
    // 1. Authenticate against backend API
    const loginRes = await window.api.post('/auth/login', {
      email,
      password
    });

    if (!loginRes || !loginRes.token) {
      throw new Error(loginRes?.message || 'Login failed to return an authentication token');
    }

    // Temporarily set token so subsequent call is authenticated
    window.api.setToken(loginRes.token);

    // 2. Fetch full student profile from database (to get branch, college, etc.)
    let fullUserProfile = { ...loginRes.user };
    try {
      const profileData = await window.api.get('/student/profile');
      if (profileData && profileData.user) {
        fullUserProfile = {
          ...fullUserProfile,
          ...profileData.user
        };
      }
    } catch (pErr) {
      // Non-fatal if profile fetch fails
    }

    // 3. Save session (token and sanitized user) and update navbar
    window.api.setSession(loginRes.token, fullUserProfile);

    showToast(`Welcome back, ${fullUserProfile.name || 'Student'}!`, 'success');

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 700);
  } catch (err) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
    showToast(err.message || 'Invalid email or password', 'error');
  }
}

/**
 * 1-Click Demo Account helper for quick testing
 */
function fillDemoAccount() {
  const emailField = document.getElementById('loginEmail');
  const passwordField = document.getElementById('loginPassword');
  if (emailField && passwordField) {
    emailField.value = 'rahul@student.edu';
    passwordField.value = 'password123';
    showToast('Demo credentials inserted. Click Sign In!', 'info');
  }
}
