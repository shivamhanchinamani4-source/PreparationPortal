/**
 * Student Placement Preparation Portal
 * js/progress.js - Performance Analytics, Charts & History Controller with Live Coding Practice Integration
 */

const progressSummaryState = {
  aptitudeTests: 0,
  technicalTests: 0,
  codingSolved: 0,
  interviewCompleted: 0
};

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
    if (apiClient && apiClient.isAuthenticated()) {
      // Avoid overriding authenticated backend metrics with stale localStorage values
      setElemText('progTotalAttempted', '...');
      setElemText('progAccuracy', '...');
      setElemText('progCorrectAnswers', '...');
      setElemText('progIncorrectAnswers', '...');
      setElemText('progCodingSolved', '...');
      setElemText('progTotalTests', '...');
    } else {
      renderProgressPage();
    }
    loadProgressAptitudeAnalytics();
    loadProgressCodingAnalytics();
    loadProgressTechnicalAnalytics();
    loadProgressInterviewAnalytics();
  });
}

function renderProgressPage() {
  const progress = getUserProgress();

  // 1. Overall stats
  const aptAttempted = progress.aptitude?.attempted || 0;
  const aptCorrect = progress.aptitude?.correct || 0;
  const aptIncorrect = progress.aptitude?.incorrect || 0;
  const aptAccuracy = aptAttempted > 0 ? Math.round((aptCorrect / aptAttempted) * 100) : 0;
  const codingSolved = progress.coding?.solved || 0;
  const totalTests = progress.testHistory?.length || 0;

  setElemText('progTotalAttempted', aptAttempted);
  setElemText('progAccuracy', `${aptAccuracy}%`);
  setElemText('progCorrectAnswers', aptCorrect);
  setElemText('progIncorrectAnswers', aptIncorrect);
  setElemText('progCodingSolved', codingSolved);
  setElemText('progTotalTests', totalTests);

  // 2. Category Performance Bars
  renderCategoryBars(progress.aptitude?.byCategory || {});

  // 3. Coding Subject Breakdown (MCQs)
  renderCodingBreakdown(progress.coding?.bySubject || {});

  // 4. HTML5 Canvas Chart (Performance Trend)
  drawTrendChart(progress.testHistory || []);

  // 5. Test History Table
  renderTestHistoryTable(progress.testHistory || []);
}

function setElemText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function renderCategoryBars(byCategory) {
  const container = document.getElementById('categoryPerformanceList');
  if (!container) return;

  const categories = [
    "Quantitative Aptitude",
    "Logical Reasoning",
    "Verbal Ability",
    "Data Interpretation",
    "Analytical Ability"
  ];

  container.innerHTML = categories.map(cat => {
    const data = byCategory[cat] || { attempted: 0, correct: 0 };
    const accuracy = data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0;

    let barColor = 'var(--primary)';
    if (accuracy >= 75) barColor = 'var(--success)';
    else if (accuracy < 40 && data.attempted > 0) barColor = 'var(--danger)';

    return `
      <div style="margin-bottom: 1.25rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.35rem;">
          <span>${escapeHtml(cat)}</span>
          <span>${data.correct}/${data.attempted} (${accuracy}%)</span>
        </div>
        <div style="width: 100%; height: 8px; background: var(--bg-subtle); border-radius: var(--radius-full); overflow: hidden;">
          <div style="width: ${accuracy}%; height: 100%; background: ${barColor}; border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderCodingBreakdown(bySubject) {
  const container = document.getElementById('codingSubjectList');
  if (!container) return;

  const subjects = [
    { key: "c_programming", name: "C Programming" },
    { key: "cpp", name: "C++ & OOP" },
    { key: "java", name: "Java & Enterprise" },
    { key: "python", name: "Python & Data Science" },
    { key: "dbms", name: "DBMS & SQL" },
    { key: "cse_subjects", name: "Core CSE (OS/CN/DSA)" },
    { key: "sql_practice", name: "SQL Practice" }
  ];

  container.innerHTML = subjects.map(s => {
    const count = bySubject[s.key] || 0;
    return `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0; border-bottom: 1px solid var(--border-color);">
        <span style="font-size: 0.9rem; font-weight: 500;">${escapeHtml(s.name)}</span>
        <span class="badge badge-primary">${count} Solved</span>
      </div>
    `;
  }).join('');
}

// Draw pure HTML5 Canvas Line/Bar Chart (Zero external dependencies)
function drawTrendChart(history) {
  const canvas = document.getElementById('trendChartCanvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const width = canvas.width = (canvas.parentElement && canvas.parentElement.clientWidth) || 600;
  const height = canvas.height = 240;

  ctx.clearRect(0, 0, width, height);

  if (history.length === 0) {
    ctx.fillStyle = '#64748b';
    ctx.font = width < 420 ? '12px Inter, sans-serif' : '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Take tests to generate your performance trend graph!', width / 2, height / 2, Math.max(180, width - 24));
    return;
  }

  // Draw grid lines
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let y = 30; y <= height - 30; y += 45) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();

    const pct = Math.round(100 - ((y - 30) / (height - 60)) * 100);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${pct}%`, 35, y + 3);
  }

  // Plot accuracy points
  const points = history.slice(-10); // last 10 tests
  const stepX = (width - 70) / Math.max(1, points.length - 1);

  ctx.beginPath();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';

  const coords = [];
  points.forEach((p, idx) => {
    const x = 50 + idx * stepX;
    const y = (height - 30) - (p.accuracy / 100) * (height - 60);
    coords.push({ x, y, acc: p.accuracy, title: p.title });
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Draw points & labels
  coords.forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#2563eb';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${c.acc}%`, c.x, c.y - 10);
  });
}

function renderTestHistoryTable(history) {
  const tbody = document.getElementById('testHistoryTableBody');
  if (!tbody) return;

  if (history.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
          No test records logged yet. Practice a test to record scores!
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = history.slice().reverse().map((t) => `
    <tr style="border-bottom: 1px solid var(--border-color);">
      <td style="padding: 0.85rem 1rem; font-weight: 600;">${escapeHtml(t.title)}</td>
      <td style="padding: 0.85rem 1rem;"><span class="badge badge-primary">${escapeHtml(t.category)}</span></td>
      <td style="padding: 0.85rem 1rem;">${t.score} / ${t.total}</td>
      <td style="padding: 0.85rem 1rem;"><span class="badge ${t.accuracy >= 70 ? 'badge-success' : (t.accuracy >= 40 ? 'badge-warning' : 'badge-danger')}">${t.accuracy}%</span></td>
      <td style="padding: 0.85rem 1rem; color: var(--text-muted);">${escapeHtml(t.timeTaken || '10:00')}</td>
      <td style="padding: 0.85rem 1rem; color: var(--text-muted);">${escapeHtml(t.date || '')}</td>
      <td style="padding: 0.85rem 1rem;">
        <button type="button" class="btn btn-sm btn-danger" data-delete-testid="${escapeHtml(String(t.id || ''))}" title="Delete record">🗑️</button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('[data-delete-testid]').forEach((btn) => {
    btn.addEventListener('click', () => deleteTestRecord(btn.getAttribute('data-delete-testid')));
  });
}

function deleteTestRecord(testId) {
  if (typeof confirm === 'function' && !confirm('Are you sure you want to remove this test record from your history?')) return;
  const progress = getUserProgress();
  progress.testHistory = (progress.testHistory || []).filter(t => t.id !== testId);
  saveUserProgress(progress);
  renderProgressPage();
  if (typeof showToast === 'function') {
    showToast('Test record deleted', 'info');
  }
}

function resetAllProgress() {
  if (typeof confirm === 'function' && confirm('CAUTION: Are you sure you want to clear your local browser progress cache? Server-stored assessment records remain preserved.')) {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
    if (apiClient && apiClient.isAuthenticated()) {
      loadProgressAptitudeAnalytics();
      loadProgressCodingAnalytics();
      loadProgressTechnicalAnalytics();
      loadProgressInterviewAnalytics();
    } else {
      renderProgressPage();
    }
    if (typeof showToast === 'function') {
      showToast('Local browser progress cache cleared.', 'info');
    }
  }
}

function exportProgressBackup() {
  const progress = getUserProgress();
  const user = getCurrentUser();
  const backup = { user, progress, exportedAt: new Date().toISOString() };

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `placement_progress_backup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  if (typeof showToast === 'function') {
    showToast('Progress backup JSON exported successfully!', 'success');
  }
}

/**
 * Load and render live Aptitude Assessment analytics, category metrics, trend chart, and history
 * from GET /api/aptitude/history
 */
async function loadProgressAptitudeAnalytics() {
  const container = document.getElementById('progAptitudeContainer');
  const tableBody = document.getElementById('testHistoryTableBody');
  const catContainer = document.getElementById('categoryPerformanceList');
  const progTotalAttempted = document.getElementById('progTotalAttempted');
  const progCorrectAnswers = document.getElementById('progCorrectAnswers');
  const progIncorrectAnswers = document.getElementById('progIncorrectAnswers');
  const progAccuracy = document.getElementById('progAccuracy');
  const progTotalTests = document.getElementById('progTotalTests');

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);

  if (!apiClient || !apiClient.isAuthenticated()) {
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 2rem 1rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
          <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔒</div>
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
            Sign In to Access Live Aptitude Analytics
          </h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 480px; margin: 0 auto 1.25rem;">
            Authenticate with your student account to inspect your full aptitude evaluation history and category-wise performance.
          </p>
          <a href="login.html" class="btn btn-sm btn-primary">Sign In to Account</a>
        </div>
      `;
    }
    return;
  }

  if (container) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <div class="spinner" style="margin-bottom: 0.5rem; width: 2rem; height: 2rem;"></div>
        <p style="color: var(--text-muted); font-size: 0.85rem;">Loading verified aptitude analytics from server...</p>
      </div>
    `;
  }

  try {
    const response = await apiClient.get('/aptitude/history?limit=50');

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve aptitude assessment records.');
    }

    const records = Array.from(
      new Map(response.data.map(item => [String(item._id || item.createdAt), item])).values()
    );
    const totalAssessments = response.pagination?.total ?? records.length;
    progressSummaryState.aptitudeTests = totalAssessments;

    if (totalAssessments === 0) {
      // Empty state
      if (progTotalAttempted) progTotalAttempted.textContent = '0';
      if (progCorrectAnswers) progCorrectAnswers.textContent = '0';
      if (progIncorrectAnswers) progIncorrectAnswers.textContent = '0';
      if (progAccuracy) progAccuracy.textContent = '0%';
      if (progTotalTests) progTotalTests.textContent = String(progressSummaryState.aptitudeTests + progressSummaryState.technicalTests);

      if (catContainer) {
        catContainer.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
            <div style="font-size: 1.75rem; margin-bottom: 0.5rem;">📊</div>
            <p style="margin: 0 0 0.5rem; font-size: 0.9rem; font-weight: 600;">No aptitude assessments completed yet.</p>
            <p style="margin: 0; font-size: 0.8rem;">Take an aptitude test across Quantitative, Logical, Verbal, DI, or Analytical categories to populate this chart.</p>
          </div>
        `;
      }

      drawTrendChart([]);

      if (tableBody) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="7" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
              No aptitude assessment records logged yet. Start with an <a href="aptitude.html" style="font-weight: 600;">Aptitude Test</a> to see your scores!
            </td>
          </tr>
        `;
      }

      if (container) {
        container.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); flex-wrap: wrap; gap: 1rem;">
            <div>
              <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem; margin-bottom: 0.2rem;">
                No Aptitude Assessment Records Found
              </div>
              <p style="color: var(--text-muted); font-size: 0.8rem; margin: 0;">
                Complete your first aptitude test to unlock verified performance analytics and subject accuracy tracking.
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
    let totalQuestionsSum = 0;
    let totalScoreSum = 0;
    let totalIncorrectSum = 0;
    let sumAccuracy = 0;
    let bestRecord = records[0];

    const categoryStats = {
      "Quantitative Aptitude": { attempted: 0, correct: 0 },
      "Logical Reasoning": { attempted: 0, correct: 0 },
      "Verbal Ability": { attempted: 0, correct: 0 },
      "Data Interpretation": { attempted: 0, correct: 0 },
      "Analytical Ability": { attempted: 0, correct: 0 }
    };

    records.forEach(r => {
      totalQuestionsSum += (r.totalQuestions || 0);
      totalScoreSum += (r.score || 0);
      totalIncorrectSum += (r.incorrect !== undefined ? r.incorrect : ((r.attempted || r.totalQuestions) - r.score));
      const acc = r.accuracy !== undefined ? r.accuracy : Math.round(((r.score || 0) / (r.totalQuestions || 1)) * 100);
      sumAccuracy += acc;

      const bestAcc = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);
      if (acc > bestAcc) {
        bestRecord = r;
      }

      // Tally by category
      if (categoryStats[r.category]) {
        categoryStats[r.category].attempted += (r.totalQuestions || 0);
        categoryStats[r.category].correct += (r.score || 0);
      }
    });

    const overallAccuracy = Math.round(sumAccuracy / records.length);
    const latestTest = records[0];
    const latestScoreText = `${latestTest.score} / ${latestTest.totalQuestions}`;
    const latestAccuracy = latestTest.accuracy !== undefined ? latestTest.accuracy : Math.round((latestTest.score / latestTest.totalQuestions) * 100);
    const bestScoreText = `${bestRecord.score} / ${bestRecord.totalQuestions}`;
    const bestAccuracy = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);

    // Update Top Overview Cards
    if (progTotalAttempted) progTotalAttempted.textContent = totalQuestionsSum;
    if (progCorrectAnswers) progCorrectAnswers.textContent = totalScoreSum;
    if (progIncorrectAnswers) progIncorrectAnswers.textContent = totalIncorrectSum;
    if (progAccuracy) progAccuracy.textContent = `${overallAccuracy}%`;
    if (progTotalTests) progTotalTests.textContent = String(progressSummaryState.aptitudeTests + progressSummaryState.technicalTests);

    // Render Category-wise Performance Bars
    if (catContainer) {
      const categories = Object.keys(categoryStats);
      catContainer.innerHTML = categories.map(cat => {
        const data = categoryStats[cat];
        const accuracy = data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0;

        let barColor = 'var(--primary)';
        if (accuracy >= 75) barColor = 'var(--success)';
        else if (accuracy < 40 && data.attempted > 0) barColor = 'var(--danger)';

        return `
          <div style="margin-bottom: 1.25rem;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.35rem;">
              <span>${escapeHtml(cat)}</span>
              <span>${data.correct}/${data.attempted} (${data.attempted > 0 ? `${accuracy}%` : 'Not attempted'})</span>
            </div>
            <div style="width: 100%; height: 8px; background: var(--bg-subtle); border-radius: var(--radius-full); overflow: hidden;">
              <div style="width: ${accuracy}%; height: 100%; background: ${barColor}; border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    // Render HTML5 Trend Chart using actual backend test history
    drawTrendChart(records.map(r => ({
      accuracy: r.accuracy !== undefined ? r.accuracy : Math.round((r.score / r.totalQuestions) * 100),
      title: r.category
    })).reverse());

    // Render Historical Test Records Table with backend data
    if (tableBody) {
      tableBody.innerHTML = records.map(r => {
        const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) : 'Recent';
        const acc = r.accuracy !== undefined ? r.accuracy : Math.round((r.score / r.totalQuestions) * 100);
        let badgeClass = 'badge-success';
        if (acc < 50) badgeClass = 'badge-danger';
        else if (acc < 80) badgeClass = 'badge-primary';

        return `
          <tr style="border-bottom: 1px solid var(--border-color);">
            <td style="padding: 0.85rem 1rem; font-weight: 600;">${escapeHtml(r.category)} Test</td>
            <td style="padding: 0.85rem 1rem;"><span class="badge badge-primary">${escapeHtml(r.category)}</span></td>
            <td style="padding: 0.85rem 1rem; font-weight: 700;">${r.score} / ${r.totalQuestions}</td>
            <td style="padding: 0.85rem 1rem;"><span class="badge ${badgeClass}">${acc}%</span></td>
            <td style="padding: 0.85rem 1rem; color: var(--text-muted); font-size: 0.85rem;">Standard</td>
            <td style="padding: 0.85rem 1rem; color: var(--text-muted); font-size: 0.85rem;">${dateStr}</td>
            <td style="padding: 0.85rem 1rem;">
              <a href="aptitude.html" class="btn btn-sm btn-outline" style="font-size: 0.75rem; padding: 0.2rem 0.5rem;">
                Retake
              </a>
            </td>
          </tr>
        `;
      }).join('');
    }

    // Render Detailed Aptitude Summary Ribbon in Container
    if (container) {
      container.innerHTML = `
        <div class="grid-4" style="gap: 1rem;">
          <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Total Assessments
            </div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">
              ${totalAssessments}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
              ${totalQuestionsSum} questions evaluated
            </div>
          </div>

          <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Latest Test Score
            </div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--primary);">
              ${latestScoreText}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
              Accuracy: <strong>${latestAccuracy}%</strong> (${escapeHtml(latestTest.category || '')})
            </div>
          </div>

          <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Best Test Score
            </div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--success);">
              ${bestScoreText}
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
              Peak accuracy: <strong>${bestAccuracy}%</strong> (${escapeHtml(bestRecord.category || '')})
            </div>
          </div>

          <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
              Average Accuracy
            </div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #6366f1;">
              ${overallAccuracy}%
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
              Across all categories
            </div>
          </div>
        </div>
      `;
    }
  } catch (err) {
    console.error('Error loading progress aptitude analytics:', err);
    if (progTotalAttempted) progTotalAttempted.textContent = '—';
    if (progCorrectAnswers) progCorrectAnswers.textContent = '—';
    if (progIncorrectAnswers) progIncorrectAnswers.textContent = '—';
    if (progAccuracy) progAccuracy.textContent = '—';
    if (progTotalTests) progTotalTests.textContent = '—';
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
          <p style="margin: 0 0 0.75rem 0; font-weight: 600; font-size: 0.9rem;">
            Unable to retrieve aptitude evaluation analytics: ${escapeHtml(err.message || 'Network error')}
          </p>
          <button class="btn btn-sm btn-outline" onclick="loadProgressAptitudeAnalytics()">Retry</button>
        </div>
      `;
    }
  }
}

/**
 * Load and render live Coding Practice analytics, difficulty stats, and full submission history
 */
async function loadProgressCodingAnalytics() {
  const container = document.getElementById('progCodingContainer');
  if (!container) return;

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);

  if (!apiClient || !apiClient.isAuthenticated()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
        <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔒</div>
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
          Sign In to Access Full Coding Analytics & History
        </h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 480px; margin: 0 auto 1.25rem;">
          Authenticate with your student account to inspect your complete submission audit trail, runtime metrics, passed test cases, and difficulty-wise progress.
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
        Loading live coding analytics and submission audit trail...
      </p>
    </div>
  `;

  try {
    const [progRes, histRes] = await Promise.all([
      apiClient.get('/coding/progress'),
      apiClient.get('/coding/history?limit=50')
    ]);

    const progData = progRes && progRes.data ? progRes.data : null;
    const history = histRes && Array.isArray(histRes.data) ? histRes.data : [];

    if (!progData) {
      throw new Error('No coding progress data returned');
    }

    // Update top metric card and language breakdown list strictly from backend data
    progressSummaryState.codingSolved = progData.uniqueSolvedCount || 0;
    const progCodingSolvedEl = document.getElementById('progCodingSolved');
    if (progCodingSolvedEl) {
      progCodingSolvedEl.textContent = progData.uniqueSolvedCount;
    }

    const codingSubjectListEl = document.getElementById('codingSubjectList');
    if (codingSubjectListEl && progData.languageBreakdown) {
      const langs = [
        { label: 'Python 3 Accepted', count: progData.languageBreakdown.python || 0 },
        { label: 'C++ Accepted', count: progData.languageBreakdown.cpp || 0 },
        { label: 'Java Accepted', count: progData.languageBreakdown.java || 0 },
        { label: 'C Accepted', count: progData.languageBreakdown.c || 0 }
      ];
      codingSubjectListEl.innerHTML = langs.map(item => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0; border-bottom: 1px solid var(--border-color);">
          <span style="font-weight: 500; font-size: 0.9rem;">${escapeHtml(item.label)}</span>
          <span class="badge ${item.count > 0 ? 'badge-success' : 'badge-primary'}">${item.count} Solved</span>
        </div>
      `).join('');
    }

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

    let historyTableHtml = '';
    if (history.length === 0) {
      historyTableHtml = `
        <div style="text-align: center; padding: 2rem 1rem; background: var(--bg-subtle); border-radius: var(--radius-sm); color: var(--text-muted); margin-top: 1rem;">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">📝</div>
          <p style="margin: 0 0 0.5rem 0; font-size: 0.95rem; font-weight: 600;">No coding submissions recorded yet.</p>
          <p style="margin: 0 0 1rem 0; font-size: 0.85rem; color: var(--text-muted);">
            Open the Coding Workspace, write solutions in C, C++, Java, or Python, and submit to see audit records here.
          </p>
          <a href="coding.html" class="btn btn-sm btn-primary">Go to Coding Practice</a>
        </div>
      `;
    } else {
      historyTableHtml = `
        <div style="overflow-x: auto; margin-top: 1rem;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
            <thead>
              <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
                <th style="padding: 0.75rem 1rem;">Problem Title</th>
                <th style="padding: 0.75rem 1rem;">Difficulty</th>
                <th style="padding: 0.75rem 1rem;">Language</th>
                <th style="padding: 0.75rem 1rem;">Verdict / Status</th>
                <th style="padding: 0.75rem 1rem;">Test Cases</th>
                <th style="padding: 0.75rem 1rem;">Runtime</th>
                <th style="padding: 0.75rem 1rem;">Submitted At</th>
                <th style="padding: 0.75rem 1rem;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${history.map(item => {
                const isAccepted = item.status === 'Accepted';
                const badgeClass = isAccepted ? 'badge-success' : 'badge-danger';
                const diffClass = (item.difficulty || '').toLowerCase() === 'easy'
                  ? 'badge-easy'
                  : ((item.difficulty || '').toLowerCase() === 'medium' ? 'badge-medium' : 'badge-hard');
                const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleString() : 'Recent';

                return `
                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 0.75rem 1rem; font-weight: 600;">
                      ${escapeHtml(item.problemTitle || 'Problem')}
                    </td>
                    <td style="padding: 0.75rem 1rem;">
                      <span class="badge ${diffClass}">${escapeHtml(item.difficulty || 'Easy')}</span>
                    </td>
                    <td style="padding: 0.75rem 1rem;">
                      <span style="font-family: var(--font-mono); text-transform: uppercase; font-size: 0.8rem; font-weight: 600;">
                        ${escapeHtml(item.language || '')}
                      </span>
                    </td>
                    <td style="padding: 0.75rem 1rem;">
                      <span class="badge ${badgeClass}">${escapeHtml(item.status || '')}</span>
                    </td>
                    <td style="padding: 0.75rem 1rem; color: var(--text-muted);">
                      ${item.passedTestCases} / ${item.totalTestCases}
                    </td>
                    <td style="padding: 0.75rem 1rem; color: var(--text-muted); font-size: 0.8rem;">
                      ${item.executionTimeMs || 0} ms
                    </td>
                    <td style="padding: 0.75rem 1rem; color: var(--text-muted); font-size: 0.8rem;">
                      ${dateStr}
                    </td>
                    <td style="padding: 0.75rem 1rem;">
                      <a href="coding.html?problem=${encodeURIComponent(String(item.problem || ''))}" class="btn btn-sm btn-outline" style="font-size: 0.75rem; padding: 0.2rem 0.5rem;">
                        Solve Again
                      </a>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    container.innerHTML = `
      <!-- High Level Metric Cards -->
      <div class="grid-4" style="gap: 1rem; margin-bottom: 1.5rem;">
        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Unique Problems Solved
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">
            ${progData.uniqueSolvedCount} <span style="font-size: 0.95rem; font-weight: 500; color: var(--text-muted);">/ ${progData.totalAvailableProblems}</span>
          </div>
          <div style="width: 100%; height: 6px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden; margin-top: 0.4rem;">
            <div style="width: ${solvedPct}%; height: 100%; background: var(--success);"></div>
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Total Submissions
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">
            ${progData.totalSubmissions}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Recorded evaluations
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Accepted Submissions
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--success);">
            ${progData.totalAcceptedSubmissions}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Full test suite passed
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Acceptance Rate
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--primary);">
            ${progData.acceptanceRate}%
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Overall code accuracy
          </div>
        </div>
      </div>

      <!-- Difficulty Breakdown & Languages -->
      <div class="grid-2" style="gap: 1.25rem; margin-bottom: 1.5rem;">
        <!-- Difficulty Breakdown -->
        <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.85rem;">
            📊 Solved by Difficulty
          </h4>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: #15803d;">Easy</span>
                <span>${diff.Easy.solved} / ${diff.Easy.total} (${easyPct}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${easyPct}%; height: 100%; background: #22c55e; border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: #b45309;">Medium</span>
                <span>${diff.Medium.solved} / ${diff.Medium.total} (${medPct}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${medPct}%; height: 100%; background: #f59e0b; border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: #b91c1c;">Hard</span>
                <span>${diff.Hard.solved} / ${diff.Hard.total} (${hardPct}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden;">
                <div style="width: ${hardPct}%; height: 100%; background: #ef4444; border-radius: var(--radius-full); transition: width 0.5s ease;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Languages Breakdown -->
        <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.85rem;">
            💻 Accepted Solutions by Language
          </h4>
          <div style="display: flex; flex-direction: column; gap: 0.65rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0; border-bottom: 1px solid var(--border-color);">
              <span style="font-weight: 600; font-size: 0.9rem;">Python 3</span>
              <span class="badge badge-primary">${progData.languageBreakdown?.python || 0} Solved</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0; border-bottom: 1px solid var(--border-color);">
              <span style="font-weight: 600; font-size: 0.9rem;">C++ (G++)</span>
              <span class="badge badge-info">${progData.languageBreakdown?.cpp || 0} Solved</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0; border-bottom: 1px solid var(--border-color);">
              <span style="font-weight: 600; font-size: 0.9rem;">Java (OpenJDK)</span>
              <span class="badge badge-warning">${progData.languageBreakdown?.java || 0} Solved</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0;">
              <span style="font-weight: 600; font-size: 0.9rem;">C (GCC)</span>
              <span class="badge badge-secondary">${progData.languageBreakdown?.c || 0} Solved</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Historical Submissions Table -->
      <div>
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
          📋 Full Submission History
        </h4>
        ${historyTableHtml}
      </div>
    `;
  } catch (err) {
    console.error('Error loading progress coding analytics:', err);
    setElemText('progCodingSolved', '—');
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="margin: 0 0 0.75rem 0; font-weight: 600; font-size: 0.9rem;">
          Unable to retrieve coding progress: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadProgressCodingAnalytics()">Retry</button>
      </div>
    `;
  }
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

/**
 * Load Technical Assessment Analytics from GET /api/technical/history
 */
async function loadProgressTechnicalAnalytics() {
  const container = document.getElementById('progTechnicalContainer');
  if (!container) return;

  if (typeof window.api === 'undefined' || !window.api.isAuthenticated()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.75rem;">
          Sign in to view your personalized branch technical assessment statistics.
        </p>
        <a href="login.html" class="btn btn-sm btn-primary">Sign In</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 2rem 1rem;">
      <div class="spinner" style="margin-bottom: 0.75rem;"></div>
      <p style="color: var(--text-muted); font-size: 0.85rem;">Loading technical evaluation history...</p>
    </div>
  `;

  try {
    const response = await window.api.get('/technical/history');

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve technical history.');
    }

    const records = response.data;
    progressSummaryState.technicalTests = records.length;
    setElemText('progTotalTests', String(progressSummaryState.aptitudeTests + progressSummaryState.technicalTests));

    if (records.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md); border: 1px dashed var(--border-color);">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔬</div>
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">
            No Technical Assessments Completed Yet
          </h4>
          <p style="color: var(--text-muted); font-size: 0.85rem; max-width: 480px; margin: 0 auto 1.25rem;">
            Test your core engineering concepts with an authoritative 10-question evaluation tailored to your registered discipline.
          </p>
          <a href="technical.html" class="btn btn-sm btn-primary">
            Start Technical Assessment &rarr;
          </a>
        </div>
      `;
      return;
    }

    // Calculate analytics from authoritative backend history
    const totalAssessments = records.length;
    const latestTest = records[0];
    const latestScoreText = `${latestTest.score} / ${latestTest.totalQuestions}`;
    const latestAccuracy = latestTest.accuracy !== undefined ? latestTest.accuracy : Math.round((latestTest.score / latestTest.totalQuestions) * 100);

    // Find best score by accuracy or score ratio
    let bestRecord = records[0];
    let sumAccuracy = 0;
    records.forEach(r => {
      const acc = r.accuracy !== undefined ? r.accuracy : Math.round((r.score / r.totalQuestions) * 100);
      sumAccuracy += acc;
      const bestAcc = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);
      if (acc > bestAcc) {
        bestRecord = r;
      }
    });

    const bestScoreText = `${bestRecord.score} / ${bestRecord.totalQuestions}`;
    const bestAccuracy = bestRecord.accuracy !== undefined ? bestRecord.accuracy : Math.round((bestRecord.score / bestRecord.totalQuestions) * 100);
    const avgAccuracy = Math.round(sumAccuracy / totalAssessments);

    const primaryBranch = latestTest.branch || (typeof window.api.getUser === 'function' && window.api.getUser()?.branch) || 'Engineering';

    const tableRows = records.slice(0, 5).map((r, idx) => {
      const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }) : 'Recent';

      const acc = r.accuracy !== undefined ? r.accuracy : Math.round((r.score / r.totalQuestions) * 100);
      let badgeClass = 'badge-success';
      if (acc < 50) badgeClass = 'badge-danger';
      else if (acc < 80) badgeClass = 'badge-primary';

      return `
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 0.65rem 0.85rem; font-weight: 600; color: var(--text-main);">
            ${escapeHtml(r.subject || 'Core Technical')}
          </td>
          <td style="padding: 0.65rem 0.85rem;">
            <span class="badge" style="background: var(--bg-subtle); color: var(--text-muted); font-weight: 600;">
              ${escapeHtml(r.branch || primaryBranch)}
            </span>
          </td>
          <td style="padding: 0.65rem 0.85rem; font-weight: 700; color: var(--text-main);">
            ${r.score} / ${r.totalQuestions}
          </td>
          <td style="padding: 0.65rem 0.85rem;">
            <span class="badge ${badgeClass}">${acc}%</span>
          </td>
          <td style="padding: 0.65rem 0.85rem; font-size: 0.8rem; color: var(--text-muted);">
            ${r.attempted} attempted &bull; ${r.incorrect} incorrect
          </td>
          <td style="padding: 0.65rem 0.85rem; font-size: 0.8rem; color: var(--text-muted);">
            ${dateStr}
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <!-- High Level Technical Metrics -->
      <div class="grid-4" style="gap: 1rem; margin-bottom: 1.5rem;">
        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Total Assessments
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">
            ${totalAssessments}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Discipline: <strong>${escapeHtml(primaryBranch)}</strong>
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Latest Test Score
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--primary);">
            ${latestScoreText}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Accuracy: <strong>${latestAccuracy}%</strong>
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Best Test Score
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--success);">
            ${bestScoreText}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Peak accuracy: <strong>${bestAccuracy}%</strong>
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Average Accuracy
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: #6366f1;">
            ${avgAccuracy}%
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Across all attempts
          </div>
        </div>
      </div>

      <!-- Recent Evaluations Table -->
      <div>
        <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.65rem;">
          📋 Recent Technical Test Attempts
        </h4>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
            <thead>
              <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
                <th style="padding: 0.65rem 0.85rem;">Subject</th>
                <th style="padding: 0.65rem 0.85rem;">Branch</th>
                <th style="padding: 0.65rem 0.85rem;">Score</th>
                <th style="padding: 0.65rem 0.85rem;">Accuracy</th>
                <th style="padding: 0.65rem 0.85rem;">Details</th>
                <th style="padding: 0.65rem 0.85rem;">Date</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } catch (err) {
    console.error('Error loading progress technical analytics:', err);
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="margin: 0 0 0.75rem 0; font-weight: 600; font-size: 0.9rem;">
          Unable to retrieve technical evaluation analytics: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadProgressTechnicalAnalytics()">Retry</button>
      </div>
    `;
  }
}

async function loadProgressInterviewAnalytics() {
  const container = document.getElementById('progInterviewContainer');
  if (!container) return;

  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  if (!apiClient || !apiClient.isAuthenticated()) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.75rem;">
          Sign in to synchronize and inspect your Interview Preparation progress.
        </p>
        <a href="login.html" class="btn btn-sm btn-primary">Sign In</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 2rem 1rem;">
      <div class="spinner" style="margin-bottom: 0.75rem;"></div>
      <p style="color: var(--text-muted); font-size: 0.85rem;">Loading interview preparation progress...</p>
    </div>
  `;

  try {
    const [progRes, metaRes] = await Promise.all([
      apiClient.get('/interview/progress'),
      apiClient.get('/interview/meta')
    ]);

    if (!progRes || !progRes.success || !progRes.data) {
      throw new Error(progRes?.message || 'Unable to retrieve interview progress.');
    }

    const completed = Array.isArray(progRes.data.completedQuestions) ? progRes.data.completedQuestions : [];
    const bookmarks = Array.isArray(progRes.data.bookmarks) ? progRes.data.bookmarks : [];
    const totalBank = metaRes?.data?.totalQuestions || 491;
    const pct = totalBank > 0 ? Math.min(100, Math.round((completed.length / totalBank) * 100)) : 0;

    progressSummaryState.interviewCompleted = completed.length;

    container.innerHTML = `
      <div class="grid-3" style="gap: 1rem;">
        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Questions Completed
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">
            ${completed.length} <span style="font-size: 0.95rem; font-weight: 500; color: var(--text-muted);">/ ${totalBank}</span>
          </div>
          <div style="width: 100%; height: 6px; background: rgba(0,0,0,0.08); border-radius: var(--radius-full); overflow: hidden; margin-top: 0.4rem;">
            <div style="width: ${pct}%; height: 100%; background: var(--success);"></div>
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Bank Coverage
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: var(--primary);">
            ${pct}%
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Technical &amp; Use-Case questions
          </div>
        </div>

        <div class="card" style="padding: 1rem; background: var(--bg-subtle);">
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.25rem;">
            Bookmarked Questions
          </div>
          <div style="font-size: 1.75rem; font-weight: 800; color: #b45309;">
            ${bookmarks.length}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem;">
            Saved for quick revision
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    console.error('Error loading progress interview analytics:', err);
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="margin: 0 0 0.75rem 0; font-weight: 600; font-size: 0.9rem;">
          Unable to retrieve interview preparation progress: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadProgressInterviewAnalytics()">Retry</button>
      </div>
    `;
  }
}

// CommonJS export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    renderProgressPage,
    loadProgressAptitudeAnalytics,
    loadProgressCodingAnalytics,
    loadProgressTechnicalAnalytics,
    loadProgressInterviewAnalytics,
    renderCategoryBars,
    renderCodingBreakdown,
    renderTestHistoryTable
  };
}


