/**
 * Student Placement Preparation Portal
 * js/dashboard.js - Student Dashboard Controller with Live Coding Practice Integration
 */

const dashBackendState = {
  aptitudeLoaded: false,
  aptitudeTestsCount: 0,
  aptitudeQuestionsCount: 0,
  codingLoaded: false,
  codingSolvedCount: 0,
  codingTotalCount: 8,
  interviewLoaded: false,
  interviewCompletedCount: 0,
  technicalLoaded: false,
  technicalTestsCount: 0,
  aptitudeRecords: [],
  technicalRecords: [],
  codingRecords: []
};

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    initDashboardProfile();
    loadDashboardAptitudeProgress();
    loadDashboardCodingProgress();
    loadDashboardTechnicalProgress();
    loadDashboardInterviewProgress();
  });
}

function renderDashboard() {
  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  const isAuthed = Boolean(apiClient && apiClient.isAuthenticated());
  const user = getCurrentUser() || {
    name: 'Student',
    college: null,
    branch: null,
    semester: null
  };

  const progress = getUserProgress();
  const resume = getStoredData(STORAGE_KEYS.RESUME, null);

  // 1. Welcome Message
  const nameEl = document.getElementById('dashStudentName');
  const metaEl = document.getElementById('dashStudentMeta');
  if (nameEl) nameEl.textContent = user.name || 'Student';
  if (metaEl) {
    const branchLabel = user.branch || 'Branch not set';
    const collegeLabel = user.college || 'College not specified';
    const semLabel = user.semester ? `Semester ${user.semester}` : 'Semester not set';
    metaEl.textContent = `${branchLabel} • ${collegeLabel} • ${semLabel}`;
  }

  // 2. Metrics: when authenticated, avoid overwriting live counts with stale localStorage defaults
  if (isAuthed) {
    if (!dashBackendState.aptitudeLoaded) {
      setElemText('statAptAttempted', '...');
      const aptSub = document.getElementById('statAptSubtitle');
      if (aptSub) aptSub.textContent = 'Loading accuracy...';
    }
    if (!dashBackendState.codingLoaded) {
      setElemText('statCodingSolved', '...');
      setElemText('statCodingSolvedSub', 'Loading progress...');
    }
    if (!dashBackendState.interviewLoaded) {
      setElemText('statInterviewRead', '...');
    }
  } else {
    const aptAttempted = progress.aptitude?.attempted || 0;
    const aptCorrect = progress.aptitude?.correct || 0;
    const aptAccuracy = aptAttempted > 0 ? Math.round((aptCorrect / aptAttempted) * 100) : 0;
    setElemText('statAptAttempted', aptAttempted);
    setElemText('statAptAccuracy', `${aptAccuracy}%`);
    setElemText('statCodingSolved', progress.coding?.solved || 0);
    setElemText('statInterviewRead', progress.interview?.readQuestions?.length || 0);
    renderRecentActivities(progress);
  }

  const resumeScore = resume?.atsScore || 0;
  setElemText('statResumeScore', `${resumeScore}%`);
  setElemText('statStreakCount', `${progress.streak?.count || 1} Days`);

  // 3. Overall Readiness Score
  updateOverallReadiness(
    isAuthed ? dashBackendState.codingSolvedCount : (progress.coding?.solved || 0),
    isAuthed ? dashBackendState.codingTotalCount : 8
  );

  // 4. Daily Goals
  renderDailyGoals(progress);
}

function setElemText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function updateOverallReadiness(codingSolved, totalProblems) {
  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  const isAuthed = Boolean(apiClient && apiClient.isAuthenticated());
  const progress = getUserProgress();
  const resume = getStoredData(STORAGE_KEYS.RESUME, null);

  const aptQuestions = isAuthed ? dashBackendState.aptitudeQuestionsCount : (progress.aptitude?.attempted || 0);
  const interviewRead = isAuthed ? dashBackendState.interviewCompletedCount : (progress.interview?.readQuestions?.length || 0);
  const activeCodingSolved = typeof codingSolved === 'number'
    ? codingSolved
    : (isAuthed ? dashBackendState.codingSolvedCount : (progress.coding?.solved || 0));
  const maxCoding = Math.max(1, totalProblems || dashBackendState.codingTotalCount || 8);
  const resumeScore = resume?.atsScore || 0;

  const aptPct = Math.min(100, (aptQuestions / 100) * 100);
  const codePct = Math.min(100, (activeCodingSolved / maxCoding) * 100);
  const intPct = Math.min(100, (interviewRead / 15) * 100);
  const resPct = resumeScore;

  const overallScore = Math.round(
    (aptPct * 0.3) + (codePct * 0.3) + (intPct * 0.2) + (resPct * 0.2)
  );

  const ringEl = document.getElementById('overallScoreCircle');
  const textEl = document.getElementById('overallScoreText');
  if (ringEl) {
    ringEl.style.setProperty('--score-pct', overallScore);
  }
  if (textEl) {
    textEl.textContent = `${overallScore}%`;
  }
}

function renderDailyGoals(progress) {
  const container = document.getElementById('dailyGoalsList');
  if (!container) return;

  const goals = progress.dailyGoals || {
    aptitudeTarget: 10,
    aptitudeDone: 0,
    codingTarget: 2,
    codingDone: 0,
    interviewTarget: 3,
    interviewDone: 0
  };

  const aptComplete = goals.aptitudeDone >= goals.aptitudeTarget;
  const codeComplete = goals.codingDone >= goals.codingTarget;
  const intComplete = goals.interviewDone >= goals.interviewTarget;

  container.innerHTML = `
    <div class="goal-item" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color);">
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <input type="checkbox" id="goalApt" ${aptComplete ? 'checked' : ''} onchange="toggleManualGoal('aptitude')">
        <label for="goalApt" style="cursor: pointer; ${aptComplete ? 'text-decoration: line-through; color: var(--text-muted);' : 'font-weight: 500;'}">
          Practice 10 Aptitude Questions
        </label>
      </div>
      <span class="badge ${aptComplete ? 'badge-success' : 'badge-primary'}">${goals.aptitudeDone} / ${goals.aptitudeTarget}</span>
    </div>

    <div class="goal-item" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color);">
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <input type="checkbox" id="goalCode" ${codeComplete ? 'checked' : ''} onchange="toggleManualGoal('coding')">
        <label for="goalCode" style="cursor: pointer; ${codeComplete ? 'text-decoration: line-through; color: var(--text-muted);' : 'font-weight: 500;'}">
          Solve 2 Coding Problems
        </label>
      </div>
      <span class="badge ${codeComplete ? 'badge-success' : 'badge-primary'}">${goals.codingDone} / ${goals.codingTarget}</span>
    </div>

    <div class="goal-item" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 0;">
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <input type="checkbox" id="goalInt" ${intComplete ? 'checked' : ''} onchange="toggleManualGoal('interview')">
        <label for="goalInt" style="cursor: pointer; ${intComplete ? 'text-decoration: line-through; color: var(--text-muted);' : 'font-weight: 500;'}">
          Review 3 Interview Questions
        </label>
      </div>
      <span class="badge ${intComplete ? 'badge-success' : 'badge-primary'}">${goals.interviewDone} / ${goals.interviewTarget}</span>
    </div>
  `;
}

function toggleManualGoal(type) {
  const progress = getUserProgress();
  if (type === 'aptitude') {
    progress.dailyGoals.aptitudeDone = progress.dailyGoals.aptitudeDone >= 10 ? 0 : 10;
  } else if (type === 'coding') {
    progress.dailyGoals.codingDone = progress.dailyGoals.codingDone >= 2 ? 0 : 2;
  } else if (type === 'interview') {
    progress.dailyGoals.interviewDone = progress.dailyGoals.interviewDone >= 3 ? 0 : 3;
  }
  saveUserProgress(progress);
  renderDashboard();
  if (typeof showToast === 'function') {
    showToast('Daily goal updated', 'success');
  }
}

function renderRecentActivities(progress) {
  const tbody = document.getElementById('recentActivityTable');
  if (!tbody) return;

  const history = progress.testHistory || [];
  if (history.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No tests taken yet. Start with an <a href="aptitude.html" style="font-weight: 600;">Aptitude Test</a> to see your performance!
        </td>
      </tr>
    `;
    return;
  }

  // Show up to 5 most recent
  const recents = history.slice(-5).reverse();
  tbody.innerHTML = recents.map(t => `
    <tr>
      <td style="padding: 0.75rem 1rem; font-weight: 600;">${escapeHtml(t.title)}</td>
      <td style="padding: 0.75rem 1rem;"><span class="badge badge-primary">${escapeHtml(t.category)}</span></td>
      <td style="padding: 0.75rem 1rem;">${t.score} / ${t.total}</td>
      <td style="padding: 0.75rem 1rem;"><span class="badge ${t.accuracy >= 70 ? 'badge-success' : (t.accuracy >= 40 ? 'badge-warning' : 'badge-danger')}">${t.accuracy}%</span></td>
      <td style="padding: 0.75rem 1rem; color: var(--text-muted); font-size: 0.85rem;">${escapeHtml(String(t.date || ''))}</td>
    </tr>
  `).join('');
}

/**
 * Load Aptitude Assessment Progress on Dashboard from GET /api/aptitude/history
 */
async function loadDashboardAptitudeProgress() {
  const container = document.getElementById('dashAptitudeContainer');
  const ribbonCount = document.getElementById('statAptAttempted');
  const ribbonSubtitle = document.getElementById('statAptSubtitle');
  const recentTable = document.getElementById('recentActivityTable');

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);

  if (!apiClient || !apiClient.isAuthenticated()) {
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
          <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0.5rem;">
            Sign in to view your verified aptitude performance metrics.
          </p>
          <a href="login.html" class="btn btn-sm btn-primary">Sign In</a>
        </div>
      `;
    }
    return;
  }

  if (container) {
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem;">
        <div class="spinner" style="margin-bottom: 0.5rem; width: 1.75rem; height: 1.75rem;"></div>
        <p style="color: var(--text-muted); font-size: 0.8rem;">Loading live aptitude metrics...</p>
      </div>
    `;
  }

  try {
    const response = await apiClient.get('/aptitude/history?limit=50');

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve aptitude assessment history.');
    }

    const records = response.data;
    const totalAttempts = response.pagination?.total ?? records.length;
    dashBackendState.aptitudeLoaded = true;
    dashBackendState.aptitudeTestsCount = totalAttempts;
    dashBackendState.aptitudeRecords = records;

    if (records.length === 0) {
      dashBackendState.aptitudeQuestionsCount = 0;
      updateOverallReadiness(dashBackendState.codingSolvedCount, dashBackendState.codingTotalCount);
      renderUnifiedRecentActivities();

      if (ribbonCount) ribbonCount.textContent = '0 Tests';
      if (ribbonSubtitle) {
        ribbonSubtitle.innerHTML = 'Accuracy: <strong style="color: var(--primary);">0%</strong>';
      }

      if (container) {
        container.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); flex-wrap: wrap; gap: 1rem;">
            <div>
              <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem; margin-bottom: 0.2rem;">
                No Aptitude Assessments Taken Yet
              </div>
              <p style="color: var(--text-muted); font-size: 0.8rem; margin: 0;">
                Practice Quantitative, Logical, Verbal, DI, and Analytical questions to build your readiness score.
              </p>
            </div>
            <a href="aptitude.html" class="btn btn-sm btn-primary">
              Start First Aptitude Test &rarr;
            </a>
          </div>
        `;
      }
      return;
    }

    // Calculations based strictly on backend records
    const latest = records[0];
    let totalQuestionsSum = 0;
    let totalScoreSum = 0;
    let totalAccuracySum = 0;
    let bestRecord = records[0];

    records.forEach(r => {
      totalQuestionsSum += (r.totalQuestions || 0);
      totalScoreSum += (r.score || 0);
      const acc = r.accuracy !== undefined ? r.accuracy : Math.round(((r.score || 0) / (r.totalQuestions || 1)) * 100);
      totalAccuracySum += acc;

      const bestAcc = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);
      if (acc > bestAcc) {
        bestRecord = r;
      }
    });

    dashBackendState.aptitudeQuestionsCount = totalQuestionsSum;
    updateOverallReadiness(dashBackendState.codingSolvedCount, dashBackendState.codingTotalCount);
    renderUnifiedRecentActivities();

    const avgAccuracy = Math.round(totalAccuracySum / records.length);
    const latestScoreText = `${latest.score} / ${latest.totalQuestions}`;
    const latestAccuracy = latest.accuracy !== undefined ? latest.accuracy : Math.round((latest.score / latest.totalQuestions) * 100);
    const bestScoreText = `${bestRecord.score} / ${bestRecord.totalQuestions}`;
    const bestAccuracy = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);

    const latestDateStr = latest.createdAt ? new Date(latest.createdAt).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric'
    }) : 'Recent';

    // Update Ribbon Metrics
    if (ribbonCount) ribbonCount.textContent = `${totalAttempts} ${totalAttempts === 1 ? 'Test' : 'Tests'}`;
    if (ribbonSubtitle) {
      ribbonSubtitle.innerHTML = `Avg Accuracy: <strong style="color: var(--primary);">${avgAccuracy}%</strong>`;
    }

    // Render Aptitude Summary Card
    if (container) {
      container.innerHTML = `
        <div class="grid-4" style="gap: 1rem;">
          <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Total Tests Completed
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: var(--text-main);">
              ${totalAttempts}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
              ${totalScoreSum} total correct answers
            </div>
          </div>

          <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Latest Score
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: var(--primary);">
              ${latestScoreText}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
              Accuracy: <strong style="color: #10b981;">${latestAccuracy}%</strong> (${latestDateStr})
            </div>
          </div>

          <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Best Score
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: var(--success);">
              ${bestScoreText}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
              Peak accuracy: <strong>${bestAccuracy}%</strong>
            </div>
          </div>

          <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Average Accuracy
            </div>
            <div style="font-size: 1.6rem; font-weight: 800; color: #6366f1;">
              ${avgAccuracy}%
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
              Across all categories
            </div>
          </div>
        </div>
      `;
    }
  } catch (err) {
    console.error('Error loading dashboard aptitude progress:', err);
    if (ribbonCount) ribbonCount.textContent = '—';
    if (ribbonSubtitle) ribbonSubtitle.textContent = 'Accuracy unavailable';
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 1rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; font-size: 0.85rem;">
            Unable to retrieve aptitude summary: ${escapeHtml(err.message || 'Network error')}
          </p>
          <button class="btn btn-sm btn-outline" onclick="loadDashboardAptitudeProgress()">Retry</button>
        </div>
      `;
    }
  }
}

/**
 * Load and render live Coding Practice summary and recent submissions
 */
async function loadDashboardCodingProgress() {
  const container = document.getElementById('dashCodingContainer');
  if (!container) return;

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);

  if (!apiClient || !apiClient.isAuthenticated()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
        <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔒</div>
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
          Sign In to Access Live Coding Progress
        </h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 480px; margin: 0 auto 1.25rem;">
          Authenticate to view your live unique solved problems, execution records, and performance metrics across programming languages.
        </p>
        <a href="login.html" class="btn btn-sm btn-primary">Sign In to Account</a>
      </div>
    `;
    return;
  }

  // Show loading spinner
  container.innerHTML = `
    <div style="text-align: center; padding: 2.5rem 1rem;">
      <div class="spinner"></div>
      <p style="margin-top: 1rem; font-size: 0.875rem; color: var(--text-muted); font-weight: 500;">
        Loading live coding metrics and submission history...
      </p>
    </div>
  `;

  try {
    const [progRes, histRes] = await Promise.all([
      apiClient.get('/coding/progress'),
      apiClient.get('/coding/history?limit=5')
    ]);

    const progData = progRes && progRes.data ? progRes.data : null;
    const history = histRes && Array.isArray(histRes.data) ? histRes.data : [];

    if (!progData) {
      throw new Error('No coding progress data returned');
    }

    // Update Ribbon metrics with actual authoritative backend values
    dashBackendState.codingLoaded = true;
    dashBackendState.codingSolvedCount = progData.uniqueSolvedCount;
    dashBackendState.codingTotalCount = progData.totalAvailableProblems;
    dashBackendState.codingRecords = history;

    setElemText('statCodingSolved', progData.uniqueSolvedCount);
    const solvedSub = document.getElementById('statCodingSolvedSub');
    if (solvedSub) {
      solvedSub.textContent = `${progData.uniqueSolvedCount} of ${progData.totalAvailableProblems} Problems Solved`;
    }

    // Update Overall Readiness Score taking authoritative solved count into account
    updateOverallReadiness(progData.uniqueSolvedCount, progData.totalAvailableProblems);
    renderUnifiedRecentActivities();

    // Calculate percentage solved
    const solvedPct = progData.totalAvailableProblems > 0
      ? Math.round((progData.uniqueSolvedCount / progData.totalAvailableProblems) * 100)
      : 0;

    const diff = progData.difficultyBreakdown || {
      Easy: { solved: 0, total: 0 },
      Medium: { solved: 0, total: 0 },
      Hard: { solved: 0, total: 0 }
    };

    const easyPct = diff.Easy.total > 0 ? Math.round((diff.Easy.solved / diff.Easy.total) * 100) : 0;
    const medPct = diff.Medium.total > 0 ? Math.round((diff.Medium.solved / diff.Medium.total) * 100) : 0;
    const hardPct = diff.Hard.total > 0 ? Math.round((diff.Hard.solved / diff.Hard.total) * 100) : 0;

    // Build recent history rows
    let historyHtml = '';
    if (history.length === 0) {
      historyHtml = `
        <div style="text-align: center; padding: 1.75rem 1rem; background: var(--bg-subtle); border-radius: var(--radius-sm); color: var(--text-muted); margin-top: 1rem;">
          <p style="margin: 0 0 0.75rem 0; font-size: 0.9rem;">No coding submissions recorded yet.</p>
          <a href="coding.html" class="btn btn-sm btn-primary">Start Practicing Problems</a>
        </div>
      `;
    } else {
      historyHtml = `
        <div style="overflow-x: auto; margin-top: 1rem;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
            <thead>
              <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
                <th style="padding: 0.65rem 0.85rem;">Problem</th>
                <th style="padding: 0.65rem 0.85rem;">Difficulty</th>
                <th style="padding: 0.65rem 0.85rem;">Language</th>
                <th style="padding: 0.65rem 0.85rem;">Status</th>
                <th style="padding: 0.65rem 0.85rem;">Test Cases</th>
                <th style="padding: 0.65rem 0.85rem;">Date</th>
              </tr>
            </thead>
            <tbody>
              ${history.map(item => {
                const isAccepted = item.status === 'Accepted';
                const badgeClass = isAccepted ? 'badge-success' : 'badge-danger';
                const diffClass = (item.difficulty || '').toLowerCase() === 'easy'
                  ? 'badge-easy'
                  : ((item.difficulty || '').toLowerCase() === 'medium' ? 'badge-medium' : 'badge-hard');
                const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recent';

                return `
                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 0.65rem 0.85rem; font-weight: 600;">
                      <a href="coding.html?problem=${encodeURIComponent(String(item.problem || ''))}" style="color: var(--text-main); text-decoration: none;">
                        ${escapeHtml(item.problemTitle || 'Coding Problem')}
                      </a>
                    </td>
                    <td style="padding: 0.65rem 0.85rem;">
                      <span class="badge ${diffClass}">${escapeHtml(item.difficulty || 'Easy')}</span>
                    </td>
                    <td style="padding: 0.65rem 0.85rem;">
                      <span style="font-family: var(--font-mono); text-transform: uppercase; font-size: 0.8rem; font-weight: 600;">
                        ${escapeHtml(item.language || '')}
                      </span>
                    </td>
                    <td style="padding: 0.65rem 0.85rem;">
                      <span class="badge ${badgeClass}">${escapeHtml(item.status || '')}</span>
                    </td>
                    <td style="padding: 0.65rem 0.85rem; color: var(--text-muted);">
                      ${item.passedTestCases} / ${item.totalTestCases}
                    </td>
                    <td style="padding: 0.65rem 0.85rem; color: var(--text-muted); font-size: 0.8rem;">
                      ${dateStr}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        <div style="text-align: right; margin-top: 0.75rem;">
          <a href="progress.html" style="font-size: 0.85rem; font-weight: 600; color: var(--primary); text-decoration: none;">
            View Full Submission History &rarr;
          </a>
        </div>
      `;
    }

    container.innerHTML = `
      <!-- Top Overview Cards -->
      <div class="grid-3" style="gap: 1rem; margin-bottom: 1.25rem;">
        <!-- Solved Progress Card -->
        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Unique Solved</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--success);">${solvedPct}%</span>
          </div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">
            ${progData.uniqueSolvedCount} <span style="font-size: 0.95rem; font-weight: 500; color: var(--text-muted);">/ ${progData.totalAvailableProblems}</span>
          </div>
          <div style="width: 100%; height: 7px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
            <div style="width: ${solvedPct}%; height: 100%; background: var(--success); border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            ${progData.totalSubmissions} Total Submissions • ${progData.acceptanceRate}% Acceptance
          </div>
        </div>

        <!-- Difficulty Coverage Card -->
        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem;">
            Difficulty Coverage
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.4rem;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 600; margin-bottom: 0.15rem;">
                <span style="color: #15803d;">Easy</span>
                <span>${diff.Easy.solved}/${diff.Easy.total}</span>
              </div>
              <div style="width: 100%; height: 5px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${easyPct}%; height: 100%; background: #22c55e;"></div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 600; margin-bottom: 0.15rem;">
                <span style="color: #b45309;">Medium</span>
                <span>${diff.Medium.solved}/${diff.Medium.total}</span>
              </div>
              <div style="width: 100%; height: 5px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${medPct}%; height: 100%; background: #f59e0b;"></div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; font-weight: 600; margin-bottom: 0.15rem;">
                <span style="color: #b91c1c;">Hard</span>
                <span>${diff.Hard.solved}/${diff.Hard.total}</span>
              </div>
              <div style="width: 100%; height: 5px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${hardPct}%; height: 100%; background: #ef4444;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Languages Breakdown Card -->
        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem;">
            Languages Solved
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
            <span class="badge badge-primary" style="font-size: 0.75rem;">Python: ${progData.languageBreakdown?.python || 0}</span>
            <span class="badge badge-info" style="font-size: 0.75rem;">C++: ${progData.languageBreakdown?.cpp || 0}</span>
            <span class="badge badge-warning" style="font-size: 0.75rem;">Java: ${progData.languageBreakdown?.java || 0}</span>
            <span class="badge badge-secondary" style="font-size: 0.75rem;">C: ${progData.languageBreakdown?.c || 0}</span>
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.75rem;">
            Accepted solutions across languages
          </div>
        </div>
      </div>

      <!-- Recent Coding Activity -->
      <div>
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
          Recent Coding Submissions
        </h4>
        ${historyHtml}
      </div>
    `;
  } catch (err) {
    console.error('Error loading dashboard coding progress:', err);
    setElemText('statCodingSolved', '—');
    setElemText('statCodingSolvedSub', 'Unavailable');
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="margin: 0 0 0.75rem 0; font-weight: 600; font-size: 0.9rem;">
          Unable to retrieve coding progress: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadDashboardCodingProgress()">Retry</button>
      </div>
    `;
  }
}

/**
 * Load Technical Assessment Progress on Dashboard from GET /api/technical/history
 */
async function loadDashboardTechnicalProgress() {
  const container = document.getElementById('dashTechnicalContainer');
  if (!container) return;

  if (typeof window.api === 'undefined' || !window.api.isAuthenticated()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0.5rem;">
          Sign in to view your technical assessment summary.
        </p>
        <a href="login.html" class="btn btn-sm btn-primary">Sign In</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 1.5rem;">
      <div class="spinner" style="margin-bottom: 0.5rem; width: 1.75rem; height: 1.75rem;"></div>
      <p style="color: var(--text-muted); font-size: 0.8rem;">Loading branch technical summary...</p>
    </div>
  `;

  try {
    const response = await window.api.get('/technical/history');

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve technical assessment records.');
    }

    const records = response.data;
    dashBackendState.technicalLoaded = true;
    dashBackendState.technicalTestsCount = records.length;
    dashBackendState.technicalRecords = records;
    renderUnifiedRecentActivities();
    const user = (typeof window.api.getUser === 'function' && window.api.getUser()) || {};
    const branchCode = user.branch || (records[0] && records[0].branch) || 'Engineering';

    if (records.length === 0) {
      container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); flex-wrap: wrap; gap: 1rem;">
          <div>
            <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem; margin-bottom: 0.2rem;">
              No Technical Assessments Taken Yet
            </div>
            <p style="color: var(--text-muted); font-size: 0.8rem; margin: 0;">
              Discipline: <strong>${escapeHtml(branchCode)}</strong> &bull; Complete a 10-question evaluation to unlock branch analytics.
            </p>
          </div>
          <a href="technical.html" class="btn btn-sm btn-primary">
            Start First Test (10 Qs) &rarr;
          </a>
        </div>
      `;
      return;
    }

    const latest = records[0];
    const totalCount = records.length;
    const latestScoreText = `${latest.score} / ${latest.totalQuestions}`;
    const latestAccuracy = latest.accuracy !== undefined ? latest.accuracy : Math.round((latest.score / latest.totalQuestions) * 100);

    let bestAcc = 0;
    records.forEach(r => {
      const a = r.accuracy !== undefined ? r.accuracy : Math.round((r.score / r.totalQuestions) * 100);
      if (a > bestAcc) bestAcc = a;
    });

    const dateStr = latest.createdAt ? new Date(latest.createdAt).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric'
    }) : 'Recent';

    container.innerHTML = `
      <div class="grid-3" style="gap: 1rem;">
        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Latest Assessment Score
          </div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--primary);">
            ${latestScoreText}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
            Accuracy: <strong style="color: #10b981;">${latestAccuracy}%</strong> (${dateStr})
          </div>
        </div>

        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Completed Assessments
          </div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--text-main);">
            ${totalCount}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">
            Peak accuracy: <strong>${bestAcc}%</strong>
          </div>
        </div>

        <div style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Discipline & Actions
            </div>
            <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem;">
              ${escapeHtml(latest.branch || branchCode)}
            </div>
          </div>
          <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem;">
            <a href="technical.html" class="btn btn-sm btn-primary" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;">
              Take Test &rarr;
            </a>
            <a href="progress.html" class="btn btn-sm btn-outline" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;">
              View History
            </a>
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    console.error('Error loading dashboard technical progress:', err);
    container.innerHTML = `
      <div style="text-align: center; padding: 1rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="margin: 0 0 0.5rem 0; font-weight: 600; font-size: 0.85rem;">
          Unable to retrieve technical summary: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadDashboardTechnicalProgress()">Retry</button>
      </div>
    `;
  }
}

const PROFILE_FALLBACK_BRANCHES = [
  'CSE',
  'ISE',
  'ECE',
  'EEE',
  'Mechanical',
  'Civil',
  'AI & ML',
  'AI & DS',
  'Chemical',
  'Biotechnology',
  'Automobile',
  'Aerospace',
  'Robotics & Automation'
];

const PROFILE_BRANCH_DISPLAY_NAMES = {
  CSE: 'Computer Science & Engineering (CSE)',
  ISE: 'Information Science & Engineering (ISE)',
  ECE: 'Electronics & Communication Engineering (ECE)',
  EEE: 'Electrical & Electronics Engineering (EEE)',
  Mechanical: 'Mechanical Engineering (Mechanical)',
  Civil: 'Civil Engineering (Civil)',
  'AI & ML': 'Artificial Intelligence & Machine Learning (AI & ML)',
  'AI & DS': 'Artificial Intelligence & Data Science (AI & DS)',
  Chemical: 'Chemical Engineering (Chemical)',
  Biotechnology: 'Biotechnology (Biotechnology)',
  Automobile: 'Automobile Engineering (Automobile)',
  Aerospace: 'Aerospace Engineering (Aerospace)',
  'Robotics & Automation': 'Robotics & Automation (Robotics & Automation)'
};

let availableProfileBranches = [...PROFILE_FALLBACK_BRANCHES];

function populateProfileBranchSelect(branches, currentBranch) {
  const select = document.getElementById('profileBranch');
  if (!select) return;

  select.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = '-- Select Engineering Branch --';
  placeholder.disabled = true;
  select.appendChild(placeholder);

  branches.forEach((branchCode) => {
    const opt = document.createElement('option');
    opt.value = branchCode;
    opt.textContent = PROFILE_BRANCH_DISPLAY_NAMES[branchCode] || branchCode;
    select.appendChild(opt);
  });

  if (currentBranch && branches.includes(currentBranch)) {
    select.value = currentBranch;
  } else {
    placeholder.selected = true;
    select.value = '';
  }
}

function setProfileFormAlert(message, type) {
  const alertEl = document.getElementById('profileFormAlert');
  if (!alertEl) return;
  if (!message) {
    alertEl.style.display = 'none';
    alertEl.textContent = '';
    alertEl.className = 'alert';
    return;
  }
  alertEl.className = `alert ${type === 'error' ? 'alert-error' : 'alert-success'}`;
  alertEl.textContent = message;
  alertEl.style.display = 'block';
}

function focusProfileEditor(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  const section = document.getElementById('profileSection');
  if (section && typeof section.scrollIntoView === 'function') {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const nameInput = document.getElementById('profileName');
  if (nameInput && typeof nameInput.focus === 'function') {
    setTimeout(() => nameInput.focus(), 250);
  }
}

async function initDashboardProfile() {
  const form = document.getElementById('studentProfileForm');
  const guestBox = document.getElementById('profileGuestState');
  const badgeEl = document.getElementById('profileBranchSummaryBadge');
  if (!form && !guestBox) return;

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  if (!apiClient || !apiClient.isAuthenticated()) {
    if (form) form.style.display = 'none';
    if (guestBox) guestBox.style.display = 'block';
    if (badgeEl) badgeEl.textContent = 'Sign In Required';
    return;
  }

  if (guestBox) guestBox.style.display = 'none';
  if (form) form.style.display = 'block';

  // Fetch supported branches from public API (with safe fallback)
  try {
    const branchRes = await apiClient.get('/student/branches');
    if (branchRes && branchRes.success && Array.isArray(branchRes.branches) && branchRes.branches.length > 0) {
      availableProfileBranches = branchRes.branches;
    }
  } catch (e) {
    availableProfileBranches = [...PROFILE_FALLBACK_BRANCHES];
  }

  // Fetch authoritative student profile from protected endpoint
  let profileUser = apiClient.getUser();
  try {
    const res = await apiClient.get('/student/profile');
    if (res && res.success && res.user) {
      profileUser = res.user;
      apiClient.setUser(profileUser);
      if (typeof window.renderNavAuth === 'function') {
        window.renderNavAuth();
      }
      renderDashboard();
    }
  } catch (err) {
    setProfileFormAlert(err.message || 'Could not load latest profile from server.', 'error');
  }

  const nameInput = document.getElementById('profileName');
  const collegeInput = document.getElementById('profileCollege');
  const semesterSelect = document.getElementById('profileSemester');
  const emailReadonly = document.getElementById('profileEmailReadonly');

  if (nameInput) nameInput.value = profileUser?.name || '';
  if (collegeInput) collegeInput.value = profileUser?.college || '';
  populateProfileBranchSelect(availableProfileBranches, profileUser?.branch || '');

  if (semesterSelect) {
    const semVal = profileUser?.semester ? String(profileUser.semester) : '';
    semesterSelect.value = /^[1-8]$/.test(semVal) ? semVal : '';
  }

  if (emailReadonly) {
    emailReadonly.textContent = profileUser?.email ? `Account Email: ${profileUser.email}` : '';
  }
  if (badgeEl) {
    badgeEl.textContent = profileUser?.branch ? `Branch: ${profileUser.branch}` : 'Branch: Not Set';
  }
}

async function handleProfileUpdate(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  if (!apiClient || !apiClient.isAuthenticated()) {
    setProfileFormAlert('Please sign in again to update your profile.', 'error');
    return;
  }

  const name = (document.getElementById('profileName')?.value || '').trim();
  const college = (document.getElementById('profileCollege')?.value || '').trim();
  const branch = document.getElementById('profileBranch')?.value || '';
  const semesterRaw = (document.getElementById('profileSemester')?.value || '').trim();
  const saveBtn = document.getElementById('saveProfileBtn');

  setProfileFormAlert('', '');

  if (!name || name.length > 100) {
    setProfileFormAlert('Please enter a valid full name (1–100 characters).', 'error');
    return;
  }
  if (!college || college.length > 150) {
    setProfileFormAlert('Please enter a valid college name (1–150 characters).', 'error');
    return;
  }
  if (!availableProfileBranches.includes(branch)) {
    setProfileFormAlert('Please select one of the 13 supported engineering branches.', 'error');
    return;
  }
  if (!/^[1-8]$/.test(semesterRaw)) {
    setProfileFormAlert('Please select a valid semester between 1 and 8.', 'error');
    return;
  }

  const semester = Number.parseInt(semesterRaw, 10);
  const originalText = saveBtn ? saveBtn.textContent : '💾 Save Profile Changes';
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.textContent = '⏳ Saving...';
  }

  try {
    const res = await apiClient.put('/student/profile', {
      name,
      branch,
      semester,
      college
    });

    if (!res || !res.success || !res.user) {
      throw new Error(res?.message || 'Unable to update student profile.');
    }

    apiClient.setUser(res.user);
    if (typeof window.renderNavAuth === 'function') {
      window.renderNavAuth();
    }
    renderDashboard();
    loadDashboardTechnicalProgress();

    const badgeEl = document.getElementById('profileBranchSummaryBadge');
    if (badgeEl) {
      badgeEl.textContent = `Branch: ${res.user.branch}`;
    }

    setProfileFormAlert('Profile updated and saved successfully.', 'success');
    if (typeof showToast === 'function') {
      showToast('Student profile updated successfully!', 'success');
    }
  } catch (err) {
    const errMsg = err.message || 'Could not update student profile.';
    setProfileFormAlert(errMsg, 'error');
    if (typeof showToast === 'function') {
      showToast(errMsg, 'error');
    }
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.textContent = originalText;
    }
  }
}

async function loadDashboardInterviewProgress() {
  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  if (!apiClient || !apiClient.isAuthenticated()) return;

  try {
    const res = await apiClient.get('/interview/progress');
    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Failed to retrieve interview progress.');
    }
    const completedList = Array.isArray(res.data.completedQuestions) ? res.data.completedQuestions : [];
    dashBackendState.interviewLoaded = true;
    dashBackendState.interviewCompletedCount = completedList.length;
    setElemText('statInterviewRead', completedList.length);
    updateOverallReadiness(dashBackendState.codingSolvedCount, dashBackendState.codingTotalCount);
  } catch (err) {
    console.error('Error loading dashboard interview progress:', err);
    setElemText('statInterviewRead', '—');
  }
}

function renderUnifiedRecentActivities() {
  const recentTable = document.getElementById('recentActivityTable');
  if (!recentTable) return;

  const combined = [];
  (dashBackendState.aptitudeRecords || []).forEach(r => {
    const acc = r.accuracy !== undefined ? r.accuracy : Math.round(((r.score || 0) / (r.totalQuestions || 1)) * 100);
    combined.push({
      id: `apt:${r._id || r.createdAt}`,
      title: `${r.category || 'Aptitude'} Assessment`,
      category: r.category || 'Aptitude',
      scoreText: `${r.score || 0} / ${r.totalQuestions || 0}`,
      accuracy: acc,
      createdAt: r.createdAt ? new Date(r.createdAt).getTime() : 0
    });
  });

  (dashBackendState.technicalRecords || []).forEach(r => {
    const acc = r.accuracy !== undefined ? r.accuracy : Math.round(((r.score || 0) / (r.totalQuestions || 1)) * 100);
    combined.push({
      id: `tech:${r._id || r.createdAt}`,
      title: `${r.subject || 'Technical'} (${r.branch || 'Core'})`,
      category: 'Technical',
      scoreText: `${r.score || 0} / ${r.totalQuestions || 0}`,
      accuracy: acc,
      createdAt: r.createdAt ? new Date(r.createdAt).getTime() : 0
    });
  });

  (dashBackendState.codingRecords || []).forEach(s => {
    const totalTc = s.totalTestCases || 0;
    const passedTc = s.passedTestCases || 0;
    const acc = totalTc > 0 ? Math.round((passedTc / totalTc) * 100) : (s.status === 'Accepted' ? 100 : 0);
    combined.push({
      id: `code:${s._id || s.createdAt}`,
      title: s.problemTitle || 'Coding Challenge',
      category: `Coding (${(s.language || '').toUpperCase() || 'Code'})`,
      scoreText: `${passedTc} / ${totalTc}`,
      accuracy: acc,
      createdAt: s.createdAt ? new Date(s.createdAt).getTime() : 0
    });
  });

  const deduped = Array.from(new Map(combined.map(item => [item.id, item])).values())
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5);

  if (deduped.length === 0) {
    recentTable.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
          No tests or coding submissions recorded yet. Start with an <a href="aptitude.html" style="font-weight: 600;">Aptitude Test</a> or <a href="coding.html" style="font-weight: 600;">Coding Challenge</a>!
        </td>
      </tr>
    `;
    return;
  }

  recentTable.innerHTML = deduped.map(item => {
    const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }) : 'Recent';
    let badgeClass = 'badge-success';
    if (item.accuracy < 50) badgeClass = 'badge-danger';
    else if (item.accuracy < 80) badgeClass = 'badge-primary';

    return `
      <tr>
        <td style="padding: 0.75rem 1rem; font-weight: 600;">${escapeHtml(item.title)}</td>
        <td style="padding: 0.75rem 1rem;"><span class="badge badge-primary">${escapeHtml(item.category)}</span></td>
        <td style="padding: 0.75rem 1rem;">${escapeHtml(item.scoreText)}</td>
        <td style="padding: 0.75rem 1rem;"><span class="badge ${badgeClass}">${item.accuracy}%</span></td>
        <td style="padding: 0.75rem 1rem; color: var(--text-muted); font-size: 0.85rem;">${escapeHtml(dateStr)}</td>
      </tr>
    `;
  }).join('');
}

function escapeHtml(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// CommonJS export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    renderDashboard,
    updateOverallReadiness,
    loadDashboardAptitudeProgress,
    loadDashboardCodingProgress,
    loadDashboardTechnicalProgress,
    loadDashboardInterviewProgress,
    renderUnifiedRecentActivities,
    dashBackendState,
    initDashboardProfile,
    handleProfileUpdate,
    focusProfileEditor,
    renderDailyGoals,
    renderRecentActivities,
    toggleManualGoal
  };
}
