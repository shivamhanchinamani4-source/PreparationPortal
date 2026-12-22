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

function clearNode(el) {
  if (!el) return;
  if (typeof el.replaceChildren === 'function') {
    el.replaceChildren();
  } else {
    el.textContent = '';
  }
}

function renderSafeRetryAlert(container, labelText, messageText, onRetry) {
  clearNode(container);
  const box = document.createElement('div');
  box.className = 'alert alert-error';
  box.style.display = 'inline-block';
  box.style.textAlign = 'left';

  const strong = document.createElement('strong');
  strong.textContent = labelText;
  box.appendChild(strong);
  box.appendChild(document.createTextNode(` ${String(messageText ?? '')}`));

  if (typeof onRetry === 'function') {
    box.appendChild(document.createElement('br'));
    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn btn-sm btn-secondary';
    retryBtn.style.marginTop = '0.5rem';
    retryBtn.textContent = 'Try Again';
    retryBtn.addEventListener('click', onRetry);
    box.appendChild(retryBtn);
  }

  container.appendChild(box);
}

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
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
}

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
    console.error('Overview loading failed:', error?.name || 'Error');
    if (loadingEl) {
      renderSafeRetryAlert(
        loadingEl,
        'Error loading statistics:',
        error.message || 'Server connection error',
        loadOverviewMetrics
      );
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

    // Populate table safely with DOM APIs (zero innerHTML interpolation of user data or IDs)
    if (tableBody) {
      clearNode(tableBody);
      students.forEach((student) => {
        const initials = student.name
          ? student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
          : 'ST';
        const formattedDate = student.createdAt
          ? new Date(student.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })
          : 'N/A';

        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--border-color)';
        tr.style.fontSize = '0.875rem';

        // Column 1: Avatar + Name + Email
        const tdUser = document.createElement('td');
        tdUser.style.padding = '0.85rem 1rem';
        const userFlex = document.createElement('div');
        userFlex.style.display = 'flex';
        userFlex.style.alignItems = 'center';
        userFlex.style.gap = '0.75rem';

        const avatar = document.createElement('div');
        avatar.className = 'user-avatar-mini';
        avatar.style.width = '2.25rem';
        avatar.style.height = '2.25rem';
        avatar.style.fontSize = '0.8rem';
        avatar.style.background = '#e0e7ff';
        avatar.style.color = '#4338ca';
        avatar.textContent = initials;

        const nameCol = document.createElement('div');
        const nameDiv = document.createElement('div');
        nameDiv.style.fontWeight = '600';
        nameDiv.style.color = 'var(--text-main)';
        nameDiv.textContent = student.name || 'Anonymous';
        const emailDiv = document.createElement('div');
        emailDiv.style.fontSize = '0.75rem';
        emailDiv.style.color = 'var(--text-muted)';
        emailDiv.textContent = student.email || '';
        nameCol.appendChild(nameDiv);
        nameCol.appendChild(emailDiv);

        userFlex.appendChild(avatar);
        userFlex.appendChild(nameCol);
        tdUser.appendChild(userFlex);

        // Column 2: Branch
        const tdBranch = document.createElement('td');
        tdBranch.style.padding = '0.85rem 1rem';
        tdBranch.style.color = 'var(--text-main)';
        const branchBadge = document.createElement('span');
        branchBadge.className = 'badge';
        branchBadge.style.background = '#f1f5f9';
        branchBadge.style.color = '#334155';
        branchBadge.style.fontSize = '0.75rem';
        branchBadge.style.padding = '0.2rem 0.5rem';
        branchBadge.style.borderRadius = '4px';
        branchBadge.textContent = student.branch || 'Not Set';
        tdBranch.appendChild(branchBadge);

        // Column 3: Semester
        const tdBatch = document.createElement('td');
        tdBatch.style.padding = '0.85rem 1rem';
        tdBatch.style.color = 'var(--text-muted)';
        tdBatch.textContent = student.semester ? `Semester ${student.semester}` : 'Not Set';

        // Column 4: College
        const tdCollege = document.createElement('td');
        tdCollege.style.padding = '0.85rem 1rem';
        tdCollege.style.color = 'var(--text-muted)';
        tdCollege.style.maxWidth = '180px';
        tdCollege.style.whiteSpace = 'nowrap';
        tdCollege.style.overflow = 'hidden';
        tdCollege.style.textOverflow = 'ellipsis';
        tdCollege.textContent = student.college || 'Not Specified';

        // Column 5: Joined Date
        const tdDate = document.createElement('td');
        tdDate.style.padding = '0.85rem 1rem';
        tdDate.style.color = 'var(--text-light)';
        tdDate.style.fontSize = '0.8rem';
        tdDate.textContent = formattedDate;

        // Column 6: View Details button (listener bound safely instead of string onclick)
        const tdAction = document.createElement('td');
        tdAction.style.padding = '0.85rem 1rem';
        tdAction.style.textAlign = 'right';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm btn-outline';
        btn.style.padding = '0.35rem 0.75rem';
        btn.style.fontSize = '0.775rem';
        btn.textContent = 'View Details';
        btn.addEventListener('click', () => openStudentModal(student._id));
        tdAction.appendChild(btn);

        tr.appendChild(tdUser);
        tr.appendChild(tdBranch);
        tr.appendChild(tdBatch);
        tr.appendChild(tdCollege);
        tr.appendChild(tdDate);
        tr.appendChild(tdAction);
        tableBody.appendChild(tr);
      });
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
    console.error('Students fetch failed:', error?.name || 'Error');
    if (loadingEl) {
      renderSafeRetryAlert(
        loadingEl,
        'Error loading students:',
        error.message || 'Server error',
        () => loadStudents(currentPage, currentSearch)
      );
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

  clearNode(modalBody);
  const spinWrap = document.createElement('div');
  spinWrap.style.textAlign = 'center';
  spinWrap.style.padding = '2rem';
  const spinner = document.createElement('div');
  spinner.className = 'spinner';
  spinner.style.margin = '0 auto 0.5rem';
  const loadText = document.createElement('p');
  loadText.style.color = 'var(--text-muted)';
  loadText.style.fontSize = '0.875rem';
  loadText.textContent = 'Loading student performance record...';
  spinWrap.appendChild(spinner);
  spinWrap.appendChild(loadText);
  modalBody.appendChild(spinWrap);
  modal.classList.add('active');

  try {
    const res = await window.api.get(`/admin/students/${studentId}`);

    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Could not fetch student records');
    }

    const { student, metrics, recentHistory } = res.data;

    if (modalName) modalName.textContent = student.name || 'Student Profile';
    if (modalEmail) modalEmail.textContent = `${student.email || ''} • Branch: ${student.branch || 'N/A'}`;

    clearNode(modalBody);

    // 1. Metric Cards Grid
    const metricsGrid = document.createElement('div');
    metricsGrid.style.display = 'grid';
    metricsGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(180px, 1fr))';
    metricsGrid.style.gap = '1rem';
    metricsGrid.style.marginBottom = '1.5rem';

    const buildMetricCard = (title, mainVal, subText, subColor) => {
      const card = document.createElement('div');
      card.style.background = '#f8fafc';
      card.style.padding = '1rem';
      card.style.borderRadius = 'var(--radius-sm)';
      card.style.border = '1px solid var(--border-color)';

      const tDiv = document.createElement('div');
      tDiv.style.fontSize = '0.75rem';
      tDiv.style.color = 'var(--text-muted)';
      tDiv.style.textTransform = 'uppercase';
      tDiv.textContent = title;

      const vDiv = document.createElement('div');
      vDiv.style.fontSize = '1.25rem';
      vDiv.style.fontWeight = '700';
      vDiv.style.color = 'var(--text-main)';
      vDiv.textContent = String(mainVal);

      const sDiv = document.createElement('div');
      sDiv.style.fontSize = '0.75rem';
      sDiv.style.color = subColor || 'var(--text-light)';
      sDiv.textContent = subText;

      card.appendChild(tDiv);
      card.appendChild(vDiv);
      card.appendChild(sDiv);
      return card;
    };

    metricsGrid.appendChild(
      buildMetricCard(
        'Aptitude Tests',
        metrics?.aptitude?.testsTaken || 0,
        `Avg Accuracy: ${metrics?.aptitude?.averageAccuracy || 0}%`
      )
    );
    metricsGrid.appendChild(
      buildMetricCard(
        'Technical Tests',
        metrics?.technical?.testsTaken || 0,
        `Avg Accuracy: ${metrics?.technical?.averageAccuracy || 0}%`
      )
    );
    metricsGrid.appendChild(
      buildMetricCard(
        'Coding Submissions',
        metrics?.coding?.totalSubmissions || 0,
        `Accepted: ${metrics?.coding?.acceptedSubmissions || 0}`,
        '#16a34a'
      )
    );
    modalBody.appendChild(metricsGrid);

    // 2. Profile Information Block
    const profWrap = document.createElement('div');
    profWrap.style.marginBottom = '1.5rem';
    const profH4 = document.createElement('h4');
    profH4.style.fontSize = '0.95rem';
    profH4.style.fontWeight = '700';
    profH4.style.marginBottom = '0.5rem';
    profH4.style.color = 'var(--text-main)';
    profH4.textContent = 'Profile Information';
    profWrap.appendChild(profH4);

    const profGrid = document.createElement('div');
    profGrid.style.display = 'grid';
    profGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))';
    profGrid.style.gap = '0.5rem';
    profGrid.style.fontSize = '0.85rem';
    profGrid.style.color = 'var(--text-muted)';

    const appendProfItem = (label, value) => {
      const div = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${label}:`;
      div.appendChild(strong);
      div.appendChild(document.createTextNode(` ${value}`));
      profGrid.appendChild(div);
    };

    appendProfItem('College', student.college || 'Not specified');
    appendProfItem('Branch', student.branch || 'Not specified');
    appendProfItem(
      'Current Semester',
      student.semester ? `Semester ${student.semester}` : 'Not Set'
    );
    appendProfItem('Target Role', student.targetRole || 'Software Engineer');

    profWrap.appendChild(profGrid);
    modalBody.appendChild(profWrap);

    // 3. Recent Activity Log
    const actWrap = document.createElement('div');
    const actH4 = document.createElement('h4');
    actH4.style.fontSize = '0.95rem';
    actH4.style.fontWeight = '700';
    actH4.style.marginBottom = '0.5rem';
    actH4.style.color = 'var(--text-main)';
    actH4.textContent = 'Recent Activity Log';
    actWrap.appendChild(actH4);
    actWrap.appendChild(buildRecentActivityNode(recentHistory));
    modalBody.appendChild(actWrap);

  } catch (err) {
    renderSafeRetryAlert(modalBody, 'Error:', err.message || 'Failed to load details', null);
  }
}

/**
 * Build recent test logs DOM node safely inside the student modal
 */
function buildRecentActivityNode(history) {
  if (!history) {
    const p = document.createElement('p');
    p.style.fontSize = '0.85rem';
    p.style.color = 'var(--text-muted)';
    p.textContent = 'No activity recorded yet.';
    return p;
  }

  const ul = document.createElement('ul');
  ul.style.fontSize = '0.825rem';
  ul.style.color = 'var(--text-main)';
  ul.style.paddingLeft = '1.25rem';
  ul.style.display = 'flex';
  ul.style.flexDirection = 'column';
  ul.style.gap = '0.35rem';

  (history.aptitudeResults || []).slice(0, 5).forEach((r) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = 'Aptitude:';
    li.appendChild(strong);
    li.appendChild(
      document.createTextNode(` ${r.category || 'General'} — Score: ${r.score}/${r.totalQuestions} (${r.accuracy || 0}% accuracy)`)
    );
    ul.appendChild(li);
  });

  (history.technicalResults || []).slice(0, 5).forEach((r) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = 'Technical:';
    li.appendChild(strong);
    li.appendChild(
      document.createTextNode(` ${r.branch || 'N/A'} (${r.subject || 'General'}) — Score: ${r.score}/${r.totalQuestions} (${r.accuracy || 0}% accuracy)`)
    );
    ul.appendChild(li);
  });

  (history.codingSubmissions || []).slice(0, 5).forEach((s) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = 'Coding:';
    li.appendChild(strong);
    li.appendChild(document.createTextNode(` ${s.problemTitle || 'Problem'} (${s.language || ''}) — Status: `));

    const statusSpan = document.createElement('span');
    statusSpan.style.fontWeight = '600';
    statusSpan.style.color = s.status === 'Accepted' ? '#16a34a' : '#dc2626';
    statusSpan.textContent = s.status || '';
    li.appendChild(statusSpan);
    ul.appendChild(li);
  });

  if (ul.children.length === 0) {
    const p = document.createElement('p');
    p.style.fontSize = '0.85rem';
    p.style.color = 'var(--text-muted)';
    p.textContent = 'No recent tests completed by this student.';
    return p;
  }

  return ul;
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
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('click', (e) => {
    const modal = document.getElementById('studentDetailModal');
    if (modal && e.target === modal) {
      closeStudentModal();
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadOverviewMetrics,
    loadStudents,
    openStudentModal,
    buildRecentActivityNode
  };
}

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
