/**
 * Student Placement Preparation Portal
 * js/technical.js - Branch Technical Preparation Assessment Controller
 *
 * Connected directly to authoritative backend REST endpoints:
 * - Questions Retrieval: GET /api/technical/questions
 * - Test Evaluation: POST /api/technical/submit
 * - Test History: GET /api/technical/history
 *
 * Security & Integrity:
 * - Automatically derives branch from authenticated student profile.
 * - Answers and explanations remain hidden prior to submission.
 * - Final score and review are authoritative from the backend evaluation.
 */

let currentQuestions = [];
let userAnswers = {}; // { [questionId]: selectedOptionIndex (0-3) }
let currentStudent = null;
let isSubmitting = false;

// Supported engineering branch labels for user-friendly display
const BRANCH_LABELS = {
  'CSE': 'Computer Science & Engineering (CSE)',
  'ISE': 'Information Science & Engineering (ISE)',
  'ECE': 'Electronics & Communication Engineering (ECE)',
  'EEE': 'Electrical & Electronics Engineering (EEE)',
  'Mechanical': 'Mechanical Engineering (ME)',
  'Civil': 'Civil Engineering (CE)',
  'AI & ML': 'Artificial Intelligence & Machine Learning (AI & ML)',
  'AI & DS': 'Artificial Intelligence & Data Science (AI & DS)',
  'Chemical': 'Chemical Engineering (CHE)',
  'Biotechnology': 'Biotechnology Engineering (BT)',
  'Automobile': 'Automobile Engineering (AE)',
  'Aerospace': 'Aerospace Engineering (ASE)',
  'Robotics & Automation': 'Robotics & Automation (RA)'
};

document.addEventListener('DOMContentLoaded', () => {
  initTechnicalModule();
});

/**
 * 1. Initialize Technical Module & Verify Authentication
 */
async function initTechnicalModule() {
  if (typeof window.api === 'undefined') {
    showErrorState('API client failed to initialize. Please reload the page.');
    return;
  }

  // Check authentication
  if (!window.api.isAuthenticated()) {
    showAuthRequiredState();
    return;
  }

  currentStudent = window.api.getUser();

  // Always refresh student profile from backend so branch updates take effect immediately
  try {
    const profileData = await window.api.get('/student/profile');
    if (profileData && profileData.user) {
      currentStudent = { ...currentStudent, ...profileData.user };
      window.api.setUser(currentStudent);
    }
  } catch (e) {
    // Fallback to cached profile only when offline/transient network error occurs
  }

  if (!currentStudent || !currentStudent.branch || !BRANCH_LABELS[currentStudent.branch]) {
    showErrorState('No valid engineering branch is configured on your profile. Please update your branch in the Dashboard Profile section.');
    return;
  }

  updateHeroHeader();
  await loadBranchSubjects();
  loadTechnicalAssessment();
}

/**
 * Load available branch subjects from GET /api/technical/subjects
 */
async function loadBranchSubjects() {
  const select = document.getElementById('techSubjectFilter');
  if (!select) return;

  try {
    const res = await window.api.get('/technical/subjects');
    select.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = 'all';
    defaultOpt.textContent = 'All Branch Subjects';
    select.appendChild(defaultOpt);

    if (res && res.success && Array.isArray(res.subjects)) {
      res.subjects.forEach((subj) => {
        const opt = document.createElement('option');
        opt.value = subj;
        opt.textContent = subj;
        select.appendChild(opt);
      });
    }
  } catch (e) {
    // Keep default option safely
  }
}

/**
 * Update Hero Header with student's active branch
 */
function updateHeroHeader() {
  const branchCode = currentStudent?.branch;
  if (!branchCode) return;
  const branchName = BRANCH_LABELS[branchCode] || branchCode;

  const heroBranchBadge = document.getElementById('heroBranchBadge');
  if (heroBranchBadge) {
    heroBranchBadge.textContent = `🎯 ${branchName}`;
  }

  const heroSubtitle = document.getElementById('heroSubtitle');
  if (heroSubtitle) {
    heroSubtitle.textContent = `10-question technical assessment tailored to ${branchName}. Test your core engineering fundamentals with instant server-verified feedback.`;
  }

  const metaBranchBadge = document.getElementById('metaBranchBadge');
  if (metaBranchBadge) {
    metaBranchBadge.textContent = `Discipline: ${branchCode}`;
  }
}

/**
 * 2. Fetch 10 Branch Questions from GET /api/technical/questions
 */
async function loadTechnicalAssessment() {
  showLoadingState();
  currentQuestions = [];
  userAnswers = {};
  isSubmitting = false;

  try {
    const branch = currentStudent.branch;
    const params = new URLSearchParams({ limit: '10' });
    const selectedSubj = document.getElementById('techSubjectFilter')?.value || 'all';
    const selectedDiff = document.getElementById('techDifficultyFilter')?.value || 'all';
    if (selectedSubj !== 'all') params.set('subject', selectedSubj);
    if (selectedDiff !== 'all') params.set('difficulty', selectedDiff);

    // Backend derives student branch strictly from JWT user record
    const response = await window.api.get(`/technical/questions?${params.toString()}`);

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve technical questions.');
    }

    currentQuestions = response.data;

    if (currentQuestions.length === 0) {
      if (selectedSubj !== 'all' || selectedDiff !== 'all') {
        const container = document.getElementById('questionsContainer');
        if (container) {
          container.innerHTML = `
            <div class="card" style="text-align: center; padding: 2.5rem 1.5rem;">
              <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1rem;">
                No questions match the selected subject and difficulty filter for ${escapeHtml(branch)}.
              </p>
              <button class="btn btn-sm btn-primary" onclick="resetTechnicalFilters()">Reset Filters</button>
            </div>
          `;
        }
        document.getElementById('progressTotalCount').textContent = '0';
        updateProgressUI();
        showAssessmentState();
        return;
      }
      showErrorState(`No questions currently available for branch '${branch}'. Please check back soon.`);
      return;
    }

    renderQuestions(currentQuestions);
    showAssessmentState();
  } catch (err) {
    console.error('Error loading technical questions:', err);
    showErrorState(err.message || 'Could not load branch technical questions from server.');
  }
}

function resetTechnicalFilters() {
  const subj = document.getElementById('techSubjectFilter');
  const diff = document.getElementById('techDifficultyFilter');
  if (subj) subj.value = 'all';
  if (diff) diff.value = 'all';
  loadTechnicalAssessment();
}

/**
 * 3. Render 10 Questions into Assessment Container
 */
function renderQuestions(questions) {
  const container = document.getElementById('questionsContainer');
  if (!container) return;

  const total = questions.length;
  document.getElementById('progressTotalCount').textContent = total;
  updateProgressUI();

  // Collect unique subjects for meta bar
  const subjects = [...new Set(questions.map(q => q.subject).filter(Boolean))];
  const metaSubjectCoverage = document.getElementById('metaSubjectCoverage');
  if (metaSubjectCoverage && subjects.length > 0) {
    metaSubjectCoverage.textContent = `Subjects: ${subjects.slice(0, 3).join(', ')}${subjects.length > 3 ? '...' : ''}`;
  }

  const optionLetters = ['A', 'B', 'C', 'D'];

  const html = questions.map((q, index) => {
    const qNum = index + 1;
    const diffColor = q.difficulty === 'Easy' ? 'badge-success' : (q.difficulty === 'Medium' ? 'badge-primary' : 'badge-danger');

    const optionsHtml = q.options.map((optText, optIdx) => {
      const isSelected = userAnswers[q._id] === optIdx;
      return `
        <label class="tech-option-label ${isSelected ? 'selected' : ''}" 
               id="opt_label_${q._id}_${optIdx}"
               onclick="selectAnswer('${q._id}', ${optIdx})">
          <input type="radio" 
                 name="question_${q._id}" 
                 class="tech-option-radio" 
                 value="${optIdx}" 
                 ${isSelected ? 'checked' : ''} 
                 onchange="selectAnswer('${q._id}', ${optIdx})">
          <span class="tech-opt-key">${optionLetters[optIdx]}</span>
          <span style="font-size: 0.95rem; color: var(--text-main); line-height: 1.5; flex: 1;">
            ${escapeHtml(optText)}
          </span>
        </label>
      `;
    }).join('');

    return `
      <div class="tech-q-card ${userAnswers[q._id] !== undefined ? 'answered' : ''}" id="card_${q._id}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="badge" style="background: var(--primary); color: white; font-weight: 700;">Question ${qNum}</span>
            <span class="badge ${diffColor}">${escapeHtml(q.difficulty || 'Medium')}</span>
          </div>
          <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted);">
            <span>${escapeHtml(q.subject || '')}</span>
            ${q.topic ? ` &bull; <span>${escapeHtml(q.topic)}</span>` : ''}
          </div>
        </div>

        <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); line-height: 1.6; margin-bottom: 1.25rem;">
          ${escapeHtml(q.question)}
        </h3>

        <div class="tech-options-list">
          ${optionsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

/**
 * Handle Option Selection
 */
function selectAnswer(questionId, optionIdx) {
  if (isSubmitting) return;

  userAnswers[questionId] = optionIdx;

  // Update UI for this question card
  const card = document.getElementById(`card_${questionId}`);
  if (card) {
    card.classList.add('answered');
  }

  // Update radio labels
  for (let i = 0; i < 4; i++) {
    const label = document.getElementById(`opt_label_${questionId}_${i}`);
    if (label) {
      if (i === optionIdx) {
        label.classList.add('selected');
        const radio = label.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      } else {
        label.classList.remove('selected');
      }
    }
  }

  updateProgressUI();
}

/**
 * Clear All Answers
 */
function resetActiveAnswers() {
  if (isSubmitting) return;
  userAnswers = {};

  document.querySelectorAll('.tech-q-card').forEach(c => c.classList.remove('answered'));
  document.querySelectorAll('.tech-option-label').forEach(l => {
    l.classList.remove('selected');
    const radio = l.querySelector('input[type="radio"]');
    if (radio) radio.checked = false;
  });

  updateProgressUI();
  if (typeof window.showToast === 'function') {
    window.showToast('Cleared all active selections.', 'info');
  }
}

/**
 * Update Progress Bar and Status Text
 */
function updateProgressUI() {
  const answeredCount = Object.keys(userAnswers).length;
  const totalCount = currentQuestions.length || 10;
  const pct = Math.round((answeredCount / totalCount) * 100);

  const answeredEl = document.getElementById('progressAnsweredCount');
  if (answeredEl) answeredEl.textContent = answeredCount;

  const barFill = document.getElementById('progressBarFill');
  if (barFill) barFill.style.width = `${pct}%`;

  const statusText = document.getElementById('submitBarStatus');
  if (statusText) {
    statusText.textContent = `${answeredCount} of ${totalCount} questions answered (${pct}%)`;
  }
}

/**
 * 4. Submit Assessment to POST /api/technical/submit
 */
async function submitAssessment() {
  if (isSubmitting) return;

  const total = currentQuestions.length;
  const answered = Object.keys(userAnswers).length;

  if (answered === 0) {
    if (typeof window.showToast === 'function') {
      window.showToast('Please answer at least one question before submitting.', 'warning');
    }
    return;
  }

  if (answered < total) {
    const confirmMsg = `You have answered ${answered} of ${total} questions. ${total - answered} question(s) will be marked unattempted. Do you want to submit now?`;
    if (!confirm(confirmMsg)) {
      return;
    }
  }

  const submitBtn = document.getElementById('btnSubmitTest');
  isSubmitting = true;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Evaluating on Server...';
  }

  try {
    // Format answers array matching backend specification
    const formattedAnswers = currentQuestions
      .filter(q => userAnswers[q._id] !== undefined)
      .map(q => ({
        questionId: q._id,
        selectedOption: userAnswers[q._id]
      }));

    const payload = {
      branch: currentStudent.branch,
      subject: currentQuestions[0]?.subject || 'General Technical',
      answers: formattedAnswers
    };

    const response = await window.api.post('/technical/submit', payload);

    if (!response || !response.success || !response.result) {
      throw new Error(response?.message || 'Server failed to evaluate the test.');
    }

    // Render authoritative test results
    displayResults(response.result);

    if (typeof window.showToast === 'function') {
      window.showToast('Test evaluated and scored successfully!', 'success');
    }
  } catch (err) {
    console.error('Error submitting test:', err);
    if (typeof window.showToast === 'function') {
      window.showToast(err.message || 'Error submitting technical assessment.', 'error');
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Submit Assessment &rarr;';
    }
    isSubmitting = false;
  }
}

/**
 * 5. Display Authoritative Test Results and Detailed Review
 */
function displayResults(result) {
  // Hide assessment section, show result section
  const assessmentSec = document.getElementById('assessmentSection');
  const resultSec = document.getElementById('resultSection');
  if (assessmentSec) assessmentSec.style.display = 'none';
  if (resultSec) resultSec.style.display = 'block';

  // Metrics
  const total = result.totalQuestions || 10;
  const score = result.score || 0;
  const accuracy = result.accuracy || Math.round((score / total) * 100);
  const correct = score;
  const incorrect = result.incorrect || (result.attempted - score);

  document.getElementById('resScoreText').textContent = `${score} / ${total}`;
  document.getElementById('resAccuracyText').textContent = `${accuracy}%`;
  document.getElementById('resCorrectText').textContent = `${correct}`;
  document.getElementById('resIncorrectText').textContent = `${incorrect}`;

  const branchSub = document.getElementById('resultBranchSub');
  if (branchSub) {
    const branchName = BRANCH_LABELS[result.branch] || result.branch;
    branchSub.textContent = `Discipline: ${branchName} • Subject: ${result.subject || 'Core Technical'}`;
  }

  // Performance status badge
  const statusBadge = document.getElementById('resultStatusBadge');
  if (statusBadge) {
    if (accuracy >= 80) {
      statusBadge.className = 'badge badge-success';
      statusBadge.textContent = '🌟 Excellent Performance';
    } else if (accuracy >= 50) {
      statusBadge.className = 'badge badge-primary';
      statusBadge.textContent = '👍 Good Effort - Room for Practice';
    } else {
      statusBadge.className = 'badge badge-danger';
      statusBadge.textContent = '⚠️ Needs Revision';
    }
  }

  // Render Detailed Question-by-Question Review from result.details
  renderDetailedReview(result.details || []);

  // Scroll smoothly to results card
  window.scrollTo({ top: 150, behavior: 'smooth' });
}

/**
 * Render Detailed Question Review with Revealed Answers and Explanations
 */
function renderDetailedReview(details) {
  const container = document.getElementById('reviewDetailsContainer');
  if (!container) return;

  const optionLetters = ['A', 'B', 'C', 'D'];

  const html = details.map((d, index) => {
    const qNum = index + 1;
    const isCorrect = d.isCorrect === true;
    const isAttempted = d.selectedOption !== null && d.selectedOption !== undefined;

    let resultBadge = '';
    if (isCorrect) {
      resultBadge = '<span class="badge badge-success">✓ Correct (+1 Mark)</span>';
    } else if (isAttempted) {
      resultBadge = '<span class="badge badge-danger">✗ Incorrect</span>';
    } else {
      resultBadge = '<span class="badge" style="background: var(--bg-subtle); color: var(--text-muted);">Unattempted</span>';
    }

    const optionsHtml = d.options.map((optText, optIdx) => {
      const isRightAnswer = optIdx === d.correctAnswer;
      const isUserChoice = optIdx === d.selectedOption;

      let reviewClass = '';
      let tagHtml = '';

      if (isRightAnswer) {
        reviewClass = 'tech-review-correct';
        tagHtml = `<span class="badge badge-success" style="font-size: 0.75rem; margin-left: auto;">✓ Correct Answer</span>`;
      } else if (isUserChoice && !isRightAnswer) {
        reviewClass = 'tech-review-wrong';
        tagHtml = `<span class="badge badge-danger" style="font-size: 0.75rem; margin-left: auto;">✗ Your Answer</span>`;
      }

      return `
        <div class="tech-option-label ${reviewClass}" style="cursor: default; margin-bottom: 0.5rem;">
          <span class="tech-opt-key" style="${isRightAnswer ? 'background: #10b981; color: white;' : (isUserChoice ? 'background: #ef4444; color: white;' : '')}">
            ${optionLetters[optIdx]}
          </span>
          <span style="font-size: 0.95rem; color: var(--text-main); line-height: 1.5;">
            ${escapeHtml(optText)}
          </span>
          ${tagHtml}
        </div>
      `;
    }).join('');

    return `
      <div class="tech-q-card" style="border-left: 4px solid ${isCorrect ? 'var(--success)' : (isAttempted ? 'var(--danger)' : 'var(--border-color)')};">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="badge" style="background: var(--text-main); color: white;">Question ${qNum}</span>
            ${resultBadge}
          </div>
        </div>

        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); line-height: 1.6; margin-bottom: 1.25rem;">
          ${escapeHtml(d.question)}
        </h4>

        <div style="margin-bottom: 1.25rem;">
          ${optionsHtml}
        </div>

        <div class="tech-explanation-box">
          <strong style="color: var(--primary); display: block; margin-bottom: 0.35rem;">
            💡 Step-by-Step Technical Explanation:
          </strong>
          <p style="color: var(--text-main); margin: 0;">
            ${escapeHtml(d.explanation || 'No explanation provided.')}
          </p>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

/**
 * Retake Assessment
 */
function retakeAssessment() {
  const resultSec = document.getElementById('resultSection');
  if (resultSec) resultSec.style.display = 'none';

  loadTechnicalAssessment();
  window.scrollTo({ top: 100, behavior: 'smooth' });
}

/**
 * Switch between Live Assessment and Past History view
 */
function switchTechnicalView(view) {
  const tabTake = document.getElementById('tabTakeTest');
  const tabHist = document.getElementById('tabViewHistory');

  if (view === 'history') {
    if (tabTake) tabTake.classList.remove('active');
    if (tabHist) tabHist.classList.add('active');
    showHistoryState();
    loadTechnicalHistory();
  } else {
    if (tabTake) tabTake.classList.add('active');
    if (tabHist) tabHist.classList.remove('active');
    if (currentQuestions.length > 0) {
      showAssessmentState();
    } else {
      loadTechnicalAssessment();
    }
  }
}

/**
 * Load Technical Test History from GET /api/technical/history
 */
async function loadTechnicalHistory() {
  const container = document.getElementById('techHistoryContainer');
  if (!container) return;

  container.innerHTML = `
    <div style="text-align: center; padding: 2.5rem 1rem;">
      <div class="spinner" style="margin-bottom: 0.75rem;"></div>
      <p style="color: var(--text-muted); font-size: 0.9rem;">Fetching past test evaluations...</p>
    </div>
  `;

  try {
    const response = await window.api.get('/technical/history');

    if (!response || !response.success || !Array.isArray(response.data)) {
      throw new Error(response?.message || 'Failed to retrieve assessment history.');
    }

    const records = response.data;

    if (records.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md); border: 1px dashed var(--border-color);">
          <div style="font-size: 2.25rem; margin-bottom: 0.75rem;">📋</div>
          <h4 style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
            No Technical Tests Completed Yet
          </h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; max-width: 450px; margin: 0 auto 1.25rem;">
            You have not submitted any branch-specific technical assessments yet. Take your first 10-question test to track your performance history!
          </p>
          <button class="btn btn-primary" onclick="switchTechnicalView('assessment')">
            Start 10-Question Test &rarr;
          </button>
        </div>
      `;
      return;
    }

    const tableRows = records.map((item, idx) => {
      const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
      }) : 'Recently';

      const accuracy = item.accuracy !== undefined ? item.accuracy : Math.round((item.score / item.totalQuestions) * 100);
      let badgeClass = 'badge-success';
      if (accuracy < 50) badgeClass = 'badge-danger';
      else if (accuracy < 80) badgeClass = 'badge-primary';

      return `
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 0.85rem 1rem; font-weight: 700; color: var(--text-muted);">
            #${records.length - idx}
          </td>
          <td style="padding: 0.85rem 1rem; font-weight: 600; color: var(--text-main);">
            ${escapeHtml(item.subject || 'Core Technical')}
          </td>
          <td style="padding: 0.85rem 1rem;">
            <span class="badge" style="background: var(--bg-subtle); color: var(--text-main); font-weight: 600;">
              ${escapeHtml(item.branch || currentStudent?.branch || 'General')}
            </span>
          </td>
          <td style="padding: 0.85rem 1rem; font-weight: 700; color: var(--text-main);">
            ${item.score} / ${item.totalQuestions}
          </td>
          <td style="padding: 0.85rem 1rem;">
            <span class="badge ${badgeClass}">${accuracy}%</span>
          </td>
          <td style="padding: 0.85rem 1rem; color: var(--text-muted); font-size: 0.85rem;">
            ${item.attempted} attempted &bull; ${item.incorrect} incorrect
          </td>
          <td style="padding: 0.85rem 1rem; color: var(--text-muted); font-size: 0.85rem;">
            ${dateStr}
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
          <thead>
            <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
              <th style="padding: 0.75rem 1rem;">Attempt</th>
              <th style="padding: 0.75rem 1rem;">Subject</th>
              <th style="padding: 0.75rem 1rem;">Discipline</th>
              <th style="padding: 0.75rem 1rem;">Score</th>
              <th style="padding: 0.75rem 1rem;">Accuracy</th>
              <th style="padding: 0.75rem 1rem;">Breakdown</th>
              <th style="padding: 0.75rem 1rem;">Date</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    `;
  } catch (err) {
    console.error('Error fetching technical history:', err);
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1.5rem; background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); color: #991b1b;">
        <p style="font-weight: 600; margin-bottom: 0.75rem;">
          Unable to retrieve test history: ${escapeHtml(err.message || 'Network error')}
        </p>
        <button class="btn btn-sm btn-outline" onclick="loadTechnicalHistory()">Try Again</button>
      </div>
    `;
  }
}

/**
 * State Helpers
 */
function showLoadingState() {
  setSectionDisplay({ loading: true });
}

function showAssessmentState() {
  setSectionDisplay({ assessment: true });
}

function showHistoryState() {
  setSectionDisplay({ history: true });
}

function showErrorState(msg) {
  const errEl = document.getElementById('errorMessageText');
  if (errEl) errEl.textContent = msg;
  setSectionDisplay({ error: true });
}

function showAuthRequiredState() {
  setSectionDisplay({ auth: true });
}

function setSectionDisplay(states) {
  const authSec = document.getElementById('authRequiredSection');
  const loadSec = document.getElementById('loadingSection');
  const errSec = document.getElementById('errorSection');
  const assessSec = document.getElementById('assessmentSection');
  const resSec = document.getElementById('resultSection');
  const histSec = document.getElementById('historySection');

  if (authSec) authSec.style.display = states.auth ? 'block' : 'none';
  if (loadSec) loadSec.style.display = states.loading ? 'block' : 'none';
  if (errSec) errSec.style.display = states.error ? 'block' : 'none';
  if (assessSec) assessSec.style.display = states.assessment ? 'block' : 'none';
  if (resSec) resSec.style.display = states.result ? 'block' : 'none';
  if (histSec) histSec.style.display = states.history ? 'block' : 'none';
}

/**
 * Helper to escape HTML characters
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
