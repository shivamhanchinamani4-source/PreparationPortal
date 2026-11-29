/**
 * Student Placement Preparation Portal
 * js/aptitude.js - Comprehensive 550+ Question Aptitude Assessment Engine
 *
 * Connected directly to authoritative backend REST endpoints:
 * - Questions Retrieval: GET /api/aptitude/questions?category=...&difficulty=...&limit=...
 * - Test Submission: POST /api/aptitude/submit
 * - Test History: GET /api/aptitude/history
 *
 * Security & Integrity:
 * - Questions are loaded exclusively from MongoDB backend via GET /api/aptitude/questions.
 * - Answers and explanations remain hidden prior to submission (backend strictly excludes them).
 * - Evaluation is 100% server-side via POST /api/aptitude/submit; frontend never computes or trusts client scores.
 * - Answers and explanations are revealed strictly after server evaluation in the post-submission review.
 * - Test history is fetched per authenticated student session via GET /api/aptitude/history.
 */

// State variables
let activeTestQuestions = []; // Questions currently in test [{ _id, question, options, category, topic, difficulty }]
let currentIndex = 0;
let userAnswers = {}; // { [qIndex]: selectedOptionIndex (0-3) }
let markedReview = {}; // { [qIndex]: boolean }
let testTimer = null;
let remainingSeconds = 0;
let totalTestSeconds = 0;
let isTestActive = false;
let isSubmitting = false;
let activeCategory = 'Quantitative Aptitude';
let evaluationResult = null; // Stored server response from POST /api/aptitude/submit
let currentAptitudeMode = 'test'; // 'test' or 'history'
let currentReviewFilter = 'all';

// Supported Categories
const APTITUDE_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

document.addEventListener('DOMContentLoaded', () => {
  initAptitudeModule();
});

/**
 * 1. Initialize Aptitude Module & Setup Controls
 */
function initAptitudeModule() {
  initFilterControls();
  initKeyboardNavigation();
  updateCategoryCardCounts();
}

/**
 * Setup Event Listeners for Filters
 */
function initFilterControls() {
  const catSelect = document.getElementById('filterCategory');
  const diffSelect = document.getElementById('filterDifficulty');

  if (catSelect) {
    catSelect.addEventListener('change', () => {
      const selectedCat = catSelect.value;
      if (selectedCat !== 'all') {
        activeCategory = selectedCat;
      }
      updateCategoryStatusText();
    });
  }

  if (diffSelect) {
    diffSelect.addEventListener('change', () => {
      updateCategoryStatusText();
    });
  }

  updateCategoryStatusText();
}

function updateCategoryStatusText() {
  const catSelect = document.getElementById('filterCategory');
  const countEl = document.getElementById('filteredCount');
  if (!countEl) return;

  const cat = catSelect ? catSelect.value : 'all';
  if (cat === 'all') {
    countEl.textContent = 'Ready to launch test. Select a category or test across 551 questions.';
  } else {
    countEl.textContent = `Selected: ${cat}. Ready to load test from MongoDB backend.`;
  }
}

/**
 * Update UI counts for the 5 categories
 */
function updateCategoryCardCounts() {
  setElemText('cardCountQuant', '156 Questions');
  setElemText('cardCountLog', '116 Questions');
  setElemText('cardCountVerb', '111 Questions');
  setElemText('cardCountDI', '84 Questions');
  setElemText('cardCountAna', '84 Questions');
}

function setElemText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/**
 * Quick Category Filter from Dashboard Cards
 */
function quickFilterCategory(catName) {
  const catSelect = document.getElementById('filterCategory');
  if (catSelect) {
    catSelect.value = catName;
    activeCategory = catName;
    updateCategoryStatusText();
    window.scrollTo({ top: 320, behavior: 'smooth' });
  }
}

/**
 * Switch Mode: 'test' vs 'history'
 */
function switchAptitudeMode(mode) {
  currentAptitudeMode = mode;
  const isTest = (mode === 'test');

  const tabTest = document.getElementById('tabModeTest');
  const tabHistory = document.getElementById('tabModeHistory');
  if (tabTest) tabTest.classList.toggle('active', isTest);
  if (tabHistory) tabHistory.classList.toggle('active', !isTest);

  const testOverview = document.getElementById('testModeOverview');
  const historyContainer = document.getElementById('historyModeContainer');
  if (testOverview) testOverview.style.display = isTest ? 'block' : 'none';
  if (historyContainer) historyContainer.style.display = isTest ? 'none' : 'block';

  // Toggle filter action controls
  document.querySelectorAll('.test-param-control').forEach(el => {
    el.style.display = isTest ? 'block' : 'none';
  });

  const setupActionBtns = document.getElementById('testSetupActionBtns');
  if (setupActionBtns) {
    setupActionBtns.style.display = isTest ? 'flex' : 'none';
  }

  if (!isTest) {
    loadTestHistory();
  }
}

// ==========================================
// 2. TIMED TEST ENGINE & REST API LOADER
// ==========================================

/**
 * Start Timed Exam
 * Fetches questions from GET /api/aptitude/questions
 */
async function startTest(mode = 'exam') {
  if (isTestActive) return;

  // Check authentication
  if (typeof window.api === 'undefined' || !window.api.isAuthenticated()) {
    if (typeof showToast === 'function') {
      showToast('Please log in with your student account to start the test and save your score.', 'warning');
    } else {
      alert('Please log in to start the test.');
    }
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);
    return;
  }

  const catSelect = document.getElementById('filterCategory');
  const diffSelect = document.getElementById('filterDifficulty');
  const countSelect = document.getElementById('testQuestionCount');
  const timeSelect = document.getElementById('testTimeLimit');

  let category = catSelect ? catSelect.value : 'all';
  if (category === 'all') {
    // Default to Quantitative Aptitude if all is chosen for the single-category backend submission
    category = 'Quantitative Aptitude';
  }
  activeCategory = category;

  const difficulty = diffSelect && diffSelect.value !== 'all' ? diffSelect.value : null;
  const limit = countSelect ? (countSelect.value === 'all' ? 50 : parseInt(countSelect.value, 10)) : 10;
  const minutes = timeSelect ? parseInt(timeSelect.value, 10) : 15;

  // Build query
  const params = new URLSearchParams();
  params.append('category', category);
  if (difficulty) params.append('difficulty', difficulty);
  params.append('limit', Math.min(Math.max(limit, 1), 50));

  // Show loading state
  const startBtn = document.querySelector('#testSetupActionBtns button');
  if (startBtn) {
    startBtn.disabled = true;
    startBtn.textContent = '⏳ Loading questions from server...';
  }

  try {
    const response = await window.api.get(`/aptitude/questions?${params.toString()}`);
    if (!response || !response.success || !response.data || response.data.length === 0) {
      throw new Error(response?.message || 'No questions returned from server for the selected criteria.');
    }

    activeTestQuestions = response.data;
    currentIndex = 0;
    userAnswers = {};
    markedReview = {};
    evaluationResult = null;
    isTestActive = true;

    // Toggle visible sections
    document.getElementById('testSetupSection').style.display = 'none';
    document.getElementById('testResultSection').style.display = 'none';
    document.getElementById('testRunnerSection').style.display = 'block';

    // Start Timer
    totalTestSeconds = minutes * 60;
    remainingSeconds = totalTestSeconds;
    startTimer();

    renderQuestion();
    renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (typeof showToast === 'function') {
      showToast(`Loaded ${activeTestQuestions.length} questions for ${category}. Good luck!`, 'success');
    }
  } catch (error) {
    console.error('Failed to load test questions:', error);
    if (typeof showToast === 'function') {
      showToast(error.message || 'Failed to connect to backend server. Please ensure backend is running.', 'error');
    } else {
      alert(error.message || 'Error loading questions');
    }
  } finally {
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = '⏱️ Start Timed Exam →';
    }
  }
}

/**
 * Countdown Timer
 */
function startTimer() {
  clearInterval(testTimer);
  updateTimerUI();
  testTimer = setInterval(() => {
    remainingSeconds--;
    updateTimerUI();
    if (remainingSeconds <= 0) {
      clearInterval(testTimer);
      if (typeof showToast === 'function') {
        showToast('Time is up! Submitting your test automatically.', 'warning');
      }
      finishTest(true);
    }
  }, 1000);
}

function updateTimerUI() {
  const timerEl = document.getElementById('testTimerDisplay');
  if (!timerEl) return;
  timerEl.textContent = `⏱️ ${formatTime(remainingSeconds)}`;

  if (remainingSeconds <= 60) {
    timerEl.className = 'test-timer timer-warning';
  } else if (remainingSeconds <= 180) {
    timerEl.className = 'test-timer';
    timerEl.style.borderColor = 'var(--warning)';
    timerEl.style.color = '#b45309';
    timerEl.style.background = 'var(--warning-light)';
  } else {
    timerEl.className = 'test-timer';
    timerEl.style.borderColor = '';
    timerEl.style.color = '';
    timerEl.style.background = '';
  }
}

function formatTime(totalSeconds) {
  const m = Math.floor(Math.max(0, totalSeconds) / 60);
  const s = Math.max(0, totalSeconds) % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// ==========================================
// 3. RENDER QUESTION & PALETTE
// ==========================================

function renderQuestion() {
  const q = activeTestQuestions[currentIndex];
  if (!q) return;

  const currentNumEl = document.getElementById('currentQuestionNum');
  const totalNumEl = document.getElementById('totalQuestionNum');
  const qDisplayNumEl = document.getElementById('qDisplayNum');
  const catTopicEl = document.getElementById('qCatTopic');
  const diffBadgeEl = document.getElementById('qDiffBadge');
  const topicPillEl = document.getElementById('qTopicPill');
  const textEl = document.getElementById('questionText');
  const optionsEl = document.getElementById('optionsContainer');
  const explanationEl = document.getElementById('explanationContainer');

  if (currentNumEl) currentNumEl.textContent = currentIndex + 1;
  if (totalNumEl) totalNumEl.textContent = activeTestQuestions.length;
  if (qDisplayNumEl) qDisplayNumEl.textContent = currentIndex + 1;

  if (catTopicEl) catTopicEl.textContent = `${q.category}`;
  if (topicPillEl) topicPillEl.textContent = q.topic ? `• ${q.topic}` : '';

  if (diffBadgeEl) {
    diffBadgeEl.textContent = q.difficulty || 'Medium';
    diffBadgeEl.className = `badge badge-${(q.difficulty || 'medium').toLowerCase()}`;
  }

  if (textEl) textEl.textContent = q.question;

  // Options rendering (no answers or explanations revealed)
  const letters = ['A', 'B', 'C', 'D'];
  const answered = userAnswers[currentIndex] !== undefined;
  const userChoice = userAnswers[currentIndex];

  optionsEl.innerHTML = q.options.map((opt, idx) => {
    let classes = 'option-item';
    if (answered && userChoice === idx) classes += ' selected';

    return `
      <div class="${classes}" onclick="selectOption(${idx})">
        <div class="option-letter">${letters[idx]}</div>
        <div class="option-content">${opt}</div>
      </div>
    `;
  }).join('');

  // Pre-submission explanations must always remain hidden
  if (explanationEl) {
    explanationEl.style.display = 'none';
  }

  // Update Review button text
  const reviewBtn = document.getElementById('btnMarkReview');
  if (reviewBtn) {
    reviewBtn.textContent = markedReview[currentIndex] ? '★ Unmark Review' : '☆ Mark for Review';
  }

  // Navigation button states
  const prevBtn = document.getElementById('btnPrevQuestion');
  if (prevBtn) prevBtn.disabled = (currentIndex === 0);

  const nextBtn = document.getElementById('btnNextQuestion');
  if (nextBtn) {
    nextBtn.textContent = (currentIndex === activeTestQuestions.length - 1) ? 'Review & Submit Test' : 'Next Question →';
  }
}

function selectOption(optIndex) {
  userAnswers[currentIndex] = optIndex;
  renderQuestion();
  renderPalette();
}

function nextQuestion() {
  if (currentIndex < activeTestQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
    renderPalette();
  } else {
    confirmFinishTest();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    renderPalette();
  }
}

function jumpToQuestion(idx) {
  if (idx >= 0 && idx < activeTestQuestions.length) {
    currentIndex = idx;
    renderQuestion();
    renderPalette();
  }
}

function toggleMarkReview() {
  markedReview[currentIndex] = !markedReview[currentIndex];
  renderQuestion();
  renderPalette();
}

function clearCurrentAnswer() {
  delete userAnswers[currentIndex];
  renderQuestion();
  renderPalette();
}

function renderPalette() {
  const container = document.getElementById('questionPaletteGrid');
  if (!container) return;

  let answeredCount = 0;
  let reviewCount = 0;

  container.innerHTML = activeTestQuestions.map((q, idx) => {
    let stateClass = '';
    if (idx === currentIndex) stateClass += ' active';
    if (userAnswers[idx] !== undefined) {
      stateClass += ' answered';
      answeredCount++;
    } else if (markedReview[idx]) {
      stateClass += ' marked';
      reviewCount++;
    }

    return `
      <button class="palette-btn ${stateClass}" onclick="jumpToQuestion(${idx})" title="Question ${idx + 1}">
        ${idx + 1}
      </button>
    `;
  }).join('');

  const total = activeTestQuestions.length;
  const unvisited = total - answeredCount;

  setElemText('paletteAnsweredCount', `Ans: ${answeredCount}`);
  setElemText('paletteReviewCount', `Review: ${reviewCount}`);
  setElemText('paletteUnvisitedCount', `Left: ${unvisited}`);
}

// Keyboard shortcuts for test runner
function initKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    if (!isTestActive) return;

    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextQuestion();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevQuestion();
    } else if (e.key === 'a' || e.key === 'A' || e.key === '1') {
      selectOption(0);
    } else if (e.key === 'b' || e.key === 'B' || e.key === '2') {
      selectOption(1);
    } else if (e.key === 'c' || e.key === 'C' || e.key === '3') {
      selectOption(2);
    } else if (e.key === 'd' || e.key === 'D' || e.key === '4') {
      selectOption(3);
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMarkReview();
    }
  });
}

// ==========================================
// 4. TEST SUBMISSION & SERVER-SIDE SCORING
// ==========================================

function confirmFinishTest() {
  if (isSubmitting) return;

  const answeredCount = Object.keys(userAnswers).length;
  const total = activeTestQuestions.length;
  if (answeredCount < total) {
    const unans = total - answeredCount;
    if (!confirm(`You have answered ${answeredCount} of ${total} questions (${unans} unanswered). Do you want to submit the test now?`)) {
      return;
    }
  } else {
    if (!confirm(`You have answered all ${total} questions. Are you ready to submit your test for server evaluation?`)) {
      return;
    }
  }
  finishTest(false);
}

/**
 * Submit test answers to POST /api/aptitude/submit
 * Authoritative scoring calculated on backend
 */
async function finishTest(isAutoSubmit = false) {
  if (isSubmitting) return;
  isSubmitting = true;
  clearInterval(testTimer);
  isTestActive = false;

  // Build payload
  // POST /api/aptitude/submit expects:
  // { category: string, answers: [{ questionId: string, selectedOption: number|null }] }
  const answersPayload = activeTestQuestions.map((q, idx) => {
    const userChoice = userAnswers[idx];
    return {
      questionId: q._id || q.id,
      selectedOption: (typeof userChoice === 'number' && userChoice >= 0 && userChoice <= 3) ? userChoice : null
    };
  });

  const payload = {
    category: activeCategory,
    answers: answersPayload
  };

  // Time spent
  const elapsedSecs = Math.max(0, totalTestSeconds - remainingSeconds);
  const timeSpentStr = formatTime(elapsedSecs);

  // Show submission modal/toast
  if (typeof showToast === 'function') {
    showToast('Submitting test to server for authoritative evaluation...', 'info');
  }

  try {
    const response = await window.api.post('/aptitude/submit', payload);

    if (!response || !response.success || !response.result) {
      throw new Error(response?.message || 'Server failed to evaluate the assessment.');
    }

    evaluationResult = response.result;

    // Display Result UI with verified server scores
    displayEvaluationResult(evaluationResult, timeSpentStr);

    if (typeof showToast === 'function') {
      showToast(`Evaluation complete! Score: ${evaluationResult.score}/${evaluationResult.totalQuestions} (${evaluationResult.accuracy}% accuracy).`, 'success');
    }
  } catch (error) {
    console.error('Submission error:', error);
    if (typeof showToast === 'function') {
      showToast(`Submission failed: ${error.message || 'Network error'}. Please try again.`, 'error');
    } else {
      alert(`Submission failed: ${error.message}`);
    }

    // Allow student to retry submission
    isSubmitting = false;
    isTestActive = true;
    return;
  }

  isSubmitting = false;
}

/**
 * Display the server's evaluation result
 */
function displayEvaluationResult(result, timeSpentStr) {
  // Hide runner, show result section
  document.getElementById('testRunnerSection').style.display = 'none';
  document.getElementById('testResultSection').style.display = 'block';

  const score = result.score;
  const total = result.totalQuestions;
  const accuracy = result.accuracy;
  const incorrect = result.incorrect !== undefined ? result.incorrect : (result.attempted - score);
  const scorePct = total > 0 ? Math.round((score / total) * 100) : 0;

  // Circular score ring
  const circleEl = document.getElementById('resultCircle');
  if (circleEl) circleEl.style.setProperty('--score-pct', scorePct);

  setElemText('resultScoreVal', `${score}/${total}`);
  setElemText('resultAccuracyVal', `${accuracy}%`);
  setElemText('resultCorrectVal', score);
  setElemText('resultIncorrectVal', incorrect);
  setElemText('resultTimeTakenVal', timeSpentStr);

  // Status Badge & Feedback message
  const statusBadge = document.getElementById('resultStatusBadge');
  const tagline = document.getElementById('resultFeedbackTagline');
  if (scorePct >= 80) {
    if (statusBadge) {
      statusBadge.textContent = 'Placement Ready! 🌟';
      statusBadge.className = 'badge badge-success';
    }
    if (tagline) tagline.textContent = 'Outstanding performance! You are demonstrating top-tier campus recruitment readiness.';
  } else if (scorePct >= 50) {
    if (statusBadge) {
      statusBadge.textContent = 'Good Performance 👍';
      statusBadge.className = 'badge badge-primary';
    }
    if (tagline) tagline.textContent = 'Solid baseline score! Focus on the incorrect questions below to push into the 85%+ bracket.';
  } else {
    if (statusBadge) {
      statusBadge.textContent = 'Needs More Practice 💡';
      statusBadge.className = 'badge badge-warning';
    }
    if (tagline) tagline.textContent = 'Review the step-by-step solutions below to strengthen foundational shortcuts and formulas.';
  }

  // Render question-by-question review using server-returned details
  renderQuestionReview('all');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 5. POST-SUBMISSION DETAILED REVIEW
// ==========================================

function filterReviewResults(filterType) {
  currentReviewFilter = filterType;
  document.querySelectorAll('.review-filter-btn').forEach(btn => btn.classList.remove('active'));

  if (filterType === 'all') document.getElementById('btnRevAll')?.classList.add('active');
  if (filterType === 'incorrect') document.getElementById('btnRevInc')?.classList.add('active');
  if (filterType === 'correct') document.getElementById('btnRevCor')?.classList.add('active');
  if (filterType === 'unattempted') document.getElementById('btnRevUnatt')?.classList.add('active');

  renderQuestionReview(filterType);
}

/**
 * Render Question Review using the server-returned `evaluationResult.details`
 * Correct answers and explanations are revealed strictly here
 */
function renderQuestionReview(filterType = 'all') {
  const container = document.getElementById('detailedReviewList');
  if (!container) return;

  if (!evaluationResult || !evaluationResult.details || evaluationResult.details.length === 0) {
    container.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-muted);">No evaluation details returned by server.</div>';
    return;
  }

  const letters = ['A', 'B', 'C', 'D'];

  const filteredDetails = evaluationResult.details.map((item, idx) => ({
    ...item,
    index: idx + 1
  })).filter(item => {
    const wasAttempted = item.selectedOption !== null && item.selectedOption !== undefined;
    if (filterType === 'correct') return wasAttempted && item.isCorrect;
    if (filterType === 'incorrect') return wasAttempted && !item.isCorrect;
    if (filterType === 'unattempted') return !wasAttempted;
    return true; // all
  });

  if (filteredDetails.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        No questions match the "${filterType}" review filter.
      </div>
    `;
    return;
  }

  container.innerHTML = filteredDetails.map(item => {
    const wasAttempted = item.selectedOption !== null && item.selectedOption !== undefined;
    let badgeClass = 'badge-success';
    let badgeText = 'Correct (+1)';
    let borderAccent = 'var(--success)';

    if (!wasAttempted) {
      badgeClass = 'badge-warning';
      badgeText = 'Unattempted (0)';
      borderAccent = 'var(--warning)';
    } else if (!item.isCorrect) {
      badgeClass = 'badge-danger';
      badgeText = 'Incorrect (0)';
      borderAccent = 'var(--danger)';
    }

    const correctLetter = letters[item.correctAnswer] || item.correctAnswer;
    const correctOptText = (item.options && item.options[item.correctAnswer]) || '';

    return `
      <div class="card" style="margin-bottom: 1.25rem; border-left: 5px solid ${borderAccent};">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
          <div>
            <span style="font-weight: 800; color: var(--primary);">Question ${item.index}</span>
            <span style="font-size: 0.85rem; color: var(--text-muted); margin-left: 0.5rem;">(${evaluationResult.category})</span>
          </div>
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>

        <p style="font-weight: 500; font-size: 1.05rem; margin-bottom: 1rem; line-height: 1.6; white-space: pre-line;">${item.question}</p>

        <!-- Options summary -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1rem;">
          ${(item.options || []).map((opt, oIdx) => {
            let optBorder = 'var(--border-color)';
            let optBg = 'var(--bg-subtle)';
            let optColor = 'var(--text-main)';

            if (oIdx === item.correctAnswer) {
              optBorder = 'var(--success)';
              optBg = 'var(--success-light)';
              optColor = '#065f46';
            } else if (wasAttempted && item.selectedOption === oIdx) {
              optBorder = 'var(--danger)';
              optBg = 'var(--danger-light)';
              optColor = '#991b1b';
            }

            return `
              <div style="padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); border: 1px solid ${optBorder}; background: ${optBg}; color: ${optColor}; font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem;">
                <strong>${letters[oIdx]}.</strong> <span>${opt}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div style="font-size: 0.875rem; margin-bottom: 0.5rem;">
          <strong>Your Answer:</strong> ${wasAttempted ? `<span style="font-weight: 600;">Option ${letters[item.selectedOption]} (${item.options[item.selectedOption]})</span>` : '<span style="color: var(--text-muted); font-style: italic;">Did not answer</span>'}
        </div>

        <div style="font-size: 0.875rem; color: #166534; font-weight: 600; margin-bottom: 0.75rem;">
          <strong>Correct Answer:</strong> Option ${correctLetter} (${correctOptText})
        </div>

        <div class="explanation-box" style="margin-top: 0.5rem;">
          <strong>Detailed Explanation & Mathematical Steps:</strong>
          <p style="margin-top: 0.35rem; line-height: 1.6;">${item.explanation || 'No explanation provided.'}</p>
        </div>
      </div>
    `;
  }).join('');
}

function retakeTest() {
  document.getElementById('testResultSection').style.display = 'none';
  document.getElementById('testSetupSection').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 6. STUDENT TEST HISTORY CONTROLLER
// ==========================================

/**
 * Load student's past aptitude tests from GET /api/aptitude/history
 */
async function loadTestHistory(forceRefresh = false) {
  const container = document.getElementById('testHistoryContent');
  if (!container) return;

  if (typeof window.api === 'undefined' || !window.api.isAuthenticated()) {
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 3rem;">
        <div style="font-size: 2.5rem; margin-bottom: 1rem;">🔐</div>
        <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">Authentication Required</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
          Please log in to view your past aptitude assessment submissions and verified history.
        </p>
        <a href="login.html" class="btn btn-primary">Log In to Your Account</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
      <div class="loader" style="margin: 0 auto 1rem;"></div>
      <p style="font-size: 0.95rem;">Fetching your assessment history from server...</p>
    </div>
  `;

  try {
    const response = await window.api.get('/aptitude/history');
    if (!response || !response.success) {
      throw new Error(response?.message || 'Failed to retrieve assessment history');
    }

    const history = response.data || [];

    if (history.length === 0) {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 3rem;">
          <div style="font-size: 2.5rem; margin-bottom: 1rem;">📋</div>
          <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem;">No Assessment History Yet</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
            You have not submitted any aptitude exams yet. Take your first timed test to track your placement readiness!
          </p>
          <button class="btn btn-primary" onclick="switchAptitudeMode('test')">Start Your First Test</button>
        </div>
      `;
      return;
    }

    // Render history records
    container.innerHTML = `
      <div class="card" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg);">
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
            <thead>
              <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">#</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Category</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Date & Time</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Score</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Accuracy</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${history.map((rec, idx) => {
                const dateStr = new Date(rec.createdAt).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });
                const pct = rec.totalQuestions > 0 ? Math.round((rec.score / rec.totalQuestions) * 100) : 0;
                let badgeClass = 'badge-danger';
                let statusText = 'Needs Practice';
                if (pct >= 80) {
                  badgeClass = 'badge-success';
                  statusText = 'Placement Ready';
                } else if (pct >= 50) {
                  badgeClass = 'badge-primary';
                  statusText = 'Good Baseline';
                }

                return `
                  <tr style="border-bottom: 1px solid var(--border-color); transition: var(--transition);">
                    <td style="padding: 0.85rem 1.25rem; font-weight: 600; color: var(--text-muted);">${idx + 1}</td>
                    <td style="padding: 0.85rem 1.25rem; font-weight: 600;">
                      <span class="badge badge-primary" style="font-size: 0.8rem;">${rec.category}</span>
                    </td>
                    <td style="padding: 0.85rem 1.25rem; color: var(--text-muted); font-size: 0.85rem;">${dateStr}</td>
                    <td style="padding: 0.85rem 1.25rem; font-weight: 700; color: var(--text-main); font-size: 1rem;">
                      ${rec.score} / ${rec.totalQuestions}
                      <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: normal; margin-left: 0.25rem;">(${pct}%)</span>
                    </td>
                    <td style="padding: 0.85rem 1.25rem; font-weight: 700; color: var(--primary);">${rec.accuracy}%</td>
                    <td style="padding: 0.85rem 1.25rem;">
                      <span class="badge ${badgeClass}" style="font-size: 0.75rem;">${statusText}</span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    if (forceRefresh && typeof showToast === 'function') {
      showToast('Aptitude assessment history updated.', 'info');
    }
  } catch (err) {
    console.error('Failed to load test history:', err);
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 2.5rem;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem; color: var(--danger);">⚠️</div>
        <h4 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.35rem;">Failed to Load History</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.25rem;">${err.message || 'Error communicating with backend server.'}</p>
        <button class="btn btn-secondary" onclick="loadTestHistory(true)">Try Again</button>
      </div>
    `;
  }
}
