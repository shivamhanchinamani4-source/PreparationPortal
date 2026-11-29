/**
 * Student Placement Preparation Portal
 * js/admin-dashboard.js - Administrator Dashboard Controller
 *
 * Responsibilities:
 * - Strictly guards access: verifies session presence and role === 'admin'.
 * - Redirects unauthenticated users to admin-login.html.
 * - Redirects students attempting access to their student dashboard.html.
 * - Queries protected backend endpoints (/api/admin/overview, /api/admin/students, /api/admin/students/:id).
 * - Handles loading, empty, and error states gracefully.
 * - Provides search and pagination controls.
 * - Provides detailed modal view of student metrics and test history.
 */

let currentPage = 1;
const PAGE_LIMIT = 10;
let currentSearch = '';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Client-side security verification
  const token = window.api ? window.api.getToken() : null;
  const user = window.api ? window.api.getUser() : null;

  if (!token || !user) {
    if (typeof showToast === 'function') {
      showToast('Authentication required. Please sign in.', 'warning');
    }
    window.location.replace('admin-login.html');
    return;
  }

  if (user.role !== 'admin') {
    if (typeof showToast === 'function') {
      showToast('Access denied: Administrator privileges required.', 'error');
    }
    window.location.replace('dashboard.html');
    return;
  }

  // Display admin name
  const nameDisplay = document.getElementById('adminNameDisplay');
  if (nameDisplay && user.name) {
    nameDisplay.textContent = `Signed in as ${user.name}`;
  }

  // 2. Load dashboard data
  loadDashboardData();
});

/**
 * Load both overview metrics and the first page of students
 */
async function loadDashboardData() {
  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '⏳ Refreshing...';
  }

  try {
    await Promise.all([
      loadOverviewMetrics(),
      loadStudents(currentPage, currentSearch)
    ]);
  } finally {
    if (refreshBtn) {
      refreshBtn.disabled = false;
      refreshBtn.innerHTML = '🔄 Refresh Metrics';
    }
  }
}

/**
 * Fetch and render platform overview metrics
 */
async function loadOverviewMetrics() {
  const loadingEl = document.getElementById('statsLoading');
  const gridEl = document.getElementById('statsGrid');
  const alertEl = document.getElementById('adminStatusAlert');

  if (loadingEl) loadingEl.style.display = 'block';
  if (gridEl) gridEl.style.display = 'none';

  try {
    const res = await window.api.get('/admin/overview');

    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Failed to retrieve overview statistics');
    }

    const { students, content, activity } = res.data;

    const statStudents = document.getElementById('statStudents');
    const statAptitude = document.getElementById('statAptitudeQuestions');
    const statTechnical = document.getElementById('statTechnicalQuestions');
    const statCoding = document.getElementById('statCodingProblems');
    const statTotalTests = document.getElementById('statTotalTests');

    if (statStudents) statStudents.textContent = (students?.total || 0).toLocaleString();
    if (statAptitude) statAptitude.textContent = (content?.aptitudeQuestions || 0).toLocaleString();
    if (statTechnical) statTechnical.textContent = (content?.technicalQuestions || 0).toLocaleString();
    if (statCoding) statCoding.textContent = (content?.codingProblems || 0).toLocaleString();
    if (statTotalTests) statTotalTests.textContent = (activity?.totalAssessments || 0).toLocaleString();

    if (loadingEl) loadingEl.style.display = 'none';
    if (gridEl) gridEl.style.display = 'grid';
  } catch (error) {
    console.error('Overview loading failed:', error);
    if (loadingEl) {
      loadingEl.innerHTML = `
        <div class="alert alert-error" style="display: inline-block; text-align: left;">
          <strong>Error loading statistics:</strong> ${error.message || 'Server connection error'}
          <br><button class="btn btn-sm btn-secondary" onclick="loadOverviewMetrics()" style="margin-top: 0.5rem;">Try Again</button>
        </div>
      `;
    }
  }
}

/**
 * Fetch and render paginated students
 */
async function loadStudents(page = 1, search = '') {
  const loadingEl = document.getElementById('studentsLoading');
  const emptyEl = document.getElementById('studentsEmpty');
  const tableContainer = document.getElementById('studentsTableContainer');
  const tableBody = document.getElementById('studentsTableBody');
  const paginationContainer = document.getElementById('paginationContainer');

  if (loadingEl) loadingEl.style.display = 'block';
  if (emptyEl) emptyEl.style.display = 'none';
  if (tableContainer) tableContainer.style.display = 'none';
  if (paginationContainer) paginationContainer.style.display = 'none';

  try {
    let endpoint = `/admin/students?page=${page}&limit=${PAGE_LIMIT}`;
    if (search.trim()) {
      endpoint += `&search=${encodeURIComponent(search.trim())}`;
    }

    const res = await window.api.get(endpoint);

    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Failed to retrieve students directory');
    }

    const { students, pagination } = res.data;

    if (loadingEl) loadingEl.style.display = 'none';

    if (!students || students.length === 0) {
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }

    // Populate table
    if (tableBody) {
      tableBody.innerHTML = students.map(student => {
        const initials = student.name ? student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'ST';
        const formattedDate = student.createdAt ? new Date(student.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }) : 'N/A';

        return `
          <tr style="border-bottom: 1px solid var(--border-color); font-size: 0.875rem;">
            <td style="padding: 0.85rem 1rem;">
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <div class="user-avatar-mini" style="width: 2.25rem; height: 2.25rem; font-size: 0.8rem; background: #e0e7ff; color: #4338ca;">
                  ${initials}
                </div>
                <div>
                  <div style="font-weight: 600; color: var(--text-main);">${escapeHtml(student.name || 'Anonymous')}</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHtml(student.email || '')}</div>
                </div>
              </div>
            </td>
            <td style="padding: 0.85rem 1rem; color: var(--text-main);">
              <span class="badge" style="background: #f1f5f9; color: #334155; font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 4px;">
                ${escapeHtml(student.branch || 'Not Set')}
              </span>
            </td>
            <td style="padding: 0.85rem 1rem; color: var(--text-muted);">
              ${escapeHtml(String(student.yearOfPassing || student.gradYear || '-'))}
            </td>
            <td style="padding: 0.85rem 1rem; color: var(--text-muted); max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              ${escapeHtml(student.college || 'Not Specified')}
            </td>
            <td style="padding: 0.85rem 1rem; color: var(--text-light); font-size: 0.8rem;">
              ${formattedDate}
            </td>
            <td style="padding: 0.85rem 1rem; text-align: right;">
              <button class="btn btn-sm btn-outline" onclick="openStudentModal('${student._id}')" style="padding: 0.35rem 0.75rem; font-size: 0.775rem;">
                View Details
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    if (tableContainer) tableContainer.style.display = 'block';

    // Render pagination
    if (pagination && paginationContainer) {
      currentPage = pagination.page;
      const paginationInfo = document.getElementById('paginationInfo');
      const prevBtn = document.getElementById('prevPageBtn');
      const nextBtn = document.getElementById('nextPageBtn');

      const start = (pagination.page - 1) * pagination.limit + 1;
      const end = Math.min(pagination.page * pagination.limit, pagination.total);

      if (paginationInfo) {
        paginationInfo.textContent = `Showing ${start} - ${end} of ${pagination.total} students (Page ${pagination.page} of ${pagination.totalPages})`;
      }

      if (prevBtn) prevBtn.disabled = !pagination.hasPrevPage;
      if (nextBtn) nextBtn.disabled = !pagination.hasNextPage;

      paginationContainer.style.display = 'flex';
    }

  } catch (error) {
    console.error('Students fetch failed:', error);
    if (loadingEl) {
      loadingEl.innerHTML = `
        <div class="alert alert-error" style="display: inline-block;">
          <strong>Error loading students:</strong> ${error.message || 'Server error'}
          <br><button class="btn btn-sm btn-secondary" onclick="loadStudents(currentPage, currentSearch)" style="margin-top: 0.5rem;">Retry</button>
        </div>
      `;
    }
  }
}

/**
 * Handle student search
 */
function handleSearch() {
  const searchInput = document.getElementById('studentSearchInput');
  currentSearch = searchInput ? searchInput.value.trim() : '';
  currentPage = 1;
  loadStudents(currentPage, currentSearch);
}

/**
 * Reset student search
 */
function resetSearch() {
  const searchInput = document.getElementById('studentSearchInput');
  if (searchInput) searchInput.value = '';
  currentSearch = '';
  currentPage = 1;
  loadStudents(currentPage, '');
}

/**
 * Change page
 */
function changePage(direction) {
  currentPage += direction;
  loadStudents(currentPage, currentSearch);
}

/**
 * View detailed student assessment metrics in modal
 */
async function openStudentModal(studentId) {
  const modal = document.getElementById('studentDetailModal');
  const modalBody = document.getElementById('modalStudentBody');
  const modalName = document.getElementById('modalStudentName');
  const modalEmail = document.getElementById('modalStudentEmail');

  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div style="text-align: center; padding: 2rem;">
      <div class="spinner" style="margin: 0 auto 0.5rem;"></div>
      <p style="color: var(--text-muted); font-size: 0.875rem;">Loading student performance record...</p>
    </div>
  `;
  modal.classList.add('active');

  try {
    const res = await window.api.get(`/admin/students/${studentId}`);

    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Could not fetch student records');
    }

    const { student, metrics, recentHistory } = res.data;

    if (modalName) modalName.textContent = student.name || 'Student Profile';
    if (modalEmail) modalEmail.textContent = `${student.email} • Branch: ${student.branch || 'N/A'}`;

    modalBody.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
        <div style="background: #f8fafc; padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Aptitude Tests</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--text-main);">${metrics?.aptitude?.testsTaken || 0}</div>
          <div style="font-size: 0.75rem; color: var(--text-light);">Avg Accuracy: ${metrics?.aptitude?.averageAccuracy || 0}%</div>
        </div>
        <div style="background: #f8fafc; padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Technical Tests</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--text-main);">${metrics?.technical?.testsTaken || 0}</div>
          <div style="font-size: 0.75rem; color: var(--text-light);">Avg Accuracy: ${metrics?.technical?.averageAccuracy || 0}%</div>
        </div>
        <div style="background: #f8fafc; padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Coding Submissions</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--text-main);">${metrics?.coding?.totalSubmissions || 0}</div>
          <div style="font-size: 0.75rem; color: #16a34a;">Accepted: ${metrics?.coding?.acceptedSubmissions || 0}</div>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main);">Profile Information</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.5rem; font-size: 0.85rem; color: var(--text-muted);">
          <div><strong>College:</strong> ${escapeHtml(student.college || 'Not specified')}</div>
          <div><strong>Branch:</strong> ${escapeHtml(student.branch || 'Not specified')}</div>
          <div><strong>Graduation Year:</strong> ${escapeHtml(String(student.yearOfPassing || student.gradYear || 'N/A'))}</div>
          <div><strong>Target Role:</strong> ${escapeHtml(student.targetRole || 'Software Engineer')}</div>
        </div>
      </div>

      <div>
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main);">Recent Activity Log</h4>
        ${renderRecentActivity(recentHistory)}
      </div>
    `;

  } catch (err) {
    modalBody.innerHTML = `
      <div class="alert alert-error">
        <strong>Error:</strong> ${err.message || 'Failed to load details'}
      </div>
    `;
  }
}

/**
 * Render recent test logs inside the student modal
 */
function renderRecentActivity(history) {
  if (!history) return '<p style="font-size: 0.85rem; color: var(--text-muted);">No activity recorded yet.</p>';

  const items = [];

  (history.aptitudeResults || []).slice(0, 5).forEach(r => {
    items.push(`<li><strong>Aptitude:</strong> ${escapeHtml(r.category)} — Score: ${r.score}/${r.totalQuestions} (${r.accuracy || 0}% accuracy)</li>`);
  });

  (history.technicalResults || []).slice(0, 5).forEach(r => {
    items.push(`<li><strong>Technical:</strong> ${escapeHtml(r.branch)} (${escapeHtml(r.subject || 'General')}) — Score: ${r.score}/${r.totalQuestions} (${r.accuracy || 0}% accuracy)</li>`);
  });

  (history.codingSubmissions || []).slice(0, 5).forEach(s => {
    items.push(`<li><strong>Coding:</strong> ${escapeHtml(s.problemTitle)} (${escapeHtml(s.language)}) — Status: <span style="font-weight: 600; color: ${s.status === 'Accepted' ? '#16a34a' : '#dc2626'}">${escapeHtml(s.status)}</span></li>`);
  });

  if (items.length === 0) {
    return '<p style="font-size: 0.85rem; color: var(--text-muted);">No recent tests completed by this student.</p>';
  }

  return `<ul style="font-size: 0.825rem; color: var(--text-main); padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.35rem;">${items.join('')}</ul>`;
}

/**
 * Close student details modal
 */
function closeStudentModal() {
  const modal = document.getElementById('studentDetailModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

/**
 * Close modal when clicking on overlay background
 */
document.addEventListener('click', (e) => {
  const modal = document.getElementById('studentDetailModal');
  if (modal && e.target === modal) {
    closeStudentModal();
  }
});

/**
 * Logout admin
 */
function logoutAdmin() {
  if (window.api && typeof window.api.clearSession === 'function') {
    window.api.clearSession();
  }
  if (typeof showToast === 'function') {
    showToast('Administrator signed out successfully', 'info');
  }
  setTimeout(() => {
    window.location.replace('admin-login.html');
  }, 400);
}

/**
 * Safe HTML string escaping
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
