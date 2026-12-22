/**
 * Student Placement Preparation Portal
 * js/aptitude.js - 5,000-Question Aptitude Engine & Paginated Explorer
 *
 * Connected directly to authoritative backend REST endpoints:
 * - Metadata: GET /api/aptitude/meta
 * - Questions & Explorer: GET /api/aptitude/questions?page=...&limit=...&category=...&subtopic=...&difficulty=...&search=...&mode=...
 * - Single-Question Check (Explorer): POST /api/aptitude/check-answer
 * - Test Submission: POST /api/aptitude/submit
 * - Test History: GET /api/aptitude/history
 *
 * Security & Integrity:
 * - Questions are loaded exclusively via paginated/filtered backend APIs.
 * - Answers and explanations remain hidden prior to server submission/verification.
 * - Evaluation is 100% server-side; frontend never computes or trusts client scores.
 */

// Test Runner State
let activeTestQuestions = [];
let currentIndex = 0;
let userAnswers = {};
let markedReview = {};
let testTimer = null;
let remainingSeconds = 0;
let totalTestSeconds = 0;
let isTestActive = false;
let isSubmitting = false;
let activeCategory = 'Quantitative Aptitude';
let activeTestMode = 'timed';
let activeSubtopic = null;
let evaluationResult = null;
let currentAptitudeMode = 'test'; // 'test' | 'explorer' | 'history'
let currentReviewFilter = 'all';

// Metadata & Explorer Pagination State
let aptitudeMeta = null;
let explorerPage = 1;
let explorerLimit = 10;
let explorerTotalPages = 500;
let explorerTotalItems = 5000;
let explorerQuestions = [];
let explorerSelections = {}; // { [idx]: selectedOption (0-3) }
let explorerCheckedResults = {}; // { [idx]: serverCheckResponse }
let searchDebounceTimer = null;

// Category -> Subtopic mapping aligned with MongoDB categories
const CATEGORY_TO_SUBTOPICS = {
  'Quantitative Aptitude': [
    'Number Systems',
    'Percentages',
    'Profit and Loss',
    'Simple and Compound Interest',
    'Time and Work',
    'Time, Speed and Distance',
    'Ratio and Proportion',
    'Probability',
    'Permutations and Combinations',
    'Algebra',
    'Geometry and Mensuration',
    'Averages',
    'Mixtures and Alligations'
  ],
  'Data Interpretation': ['Data Interpretation'],
  'Logical Reasoning': [
    'Number and Letter Series',
    'Coding and Decoding',
    'Blood Relations',
    'Directions',
    'Seating Arrangements',
    'Puzzles',
    'Syllogisms',
    'Analogies',
    'Clocks and Calendars'
  ],
  'Analytical Ability': ['Statement and Conclusions', 'Puzzles'],
  'Verbal Ability': [
    'Reading Comprehension',
    'Sentence Correction',
    'Grammar',
    'Vocabulary',
    'Synonyms and Antonyms',
    'Para Jumbles',
    'Fill in the Blanks'
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initAptitudeModule();
});

/**
 * 1. Initialize Aptitude Module, Load Live Metadata & Setup Controls
 */
async function initAptitudeModule() {
  initFilterControls();
  initKeyboardNavigation();
  await loadAptitudeMetadata();
}

/**
 * Fetch live question counts, 31 subtopics, and difficulty counts from GET /api/aptitude/meta
 */
async function loadAptitudeMetadata() {
  try {
    if (typeof window.api === 'undefined') return;
    const response = await window.api.get('/aptitude/meta');
    if (!response || !response.success || !response.data) return;

    aptitudeMeta = response.data;
    const total = aptitudeMeta.totalQuestions || 5000;
    const cats = aptitudeMeta.categories || {};
    const diffs = aptitudeMeta.difficulties || {};

    setElemText('totalQuestionsBadge', `${total.toLocaleString()} Placement MCQs Available`);
    setElemText('tabExplorerTotalCount', total.toLocaleString());

    // Update category card counts
    setElemText('cardCountQuant', `${(cats['Quantitative Aptitude'] || 0).toLocaleString()} Questions`);
    setElemText('cardCountLog', `${(cats['Logical Reasoning'] || 0).toLocaleString()} Questions`);
    setElemText('cardCountVerb', `${(cats['Verbal Ability'] || 0).toLocaleString()} Questions`);
    setElemText('cardCountDI', `${(cats['Data Interpretation'] || 0).toLocaleString()} Questions`);
    setElemText('cardCountAna', `${(cats['Analytical Ability'] || 0).toLocaleString()} Questions`);

    // Update category dropdown option labels with live counts
    const catSelect = document.getElementById('filterCategory');
    if (catSelect) {
      const opts = catSelect.options;
      if (opts[0]) opts[0].textContent = `All Categories (${total.toLocaleString()} Qs)`;
      for (let i = 1; i < opts.length; i++) {
        const val = opts[i].value;
        if (cats[val] !== undefined) {
          opts[i].textContent = `${val} (${cats[val].toLocaleString()} Qs)`;
        }
      }
    }

    // Update difficulty summary text
    setElemText(
      'difficultySummaryText',
      `Easy: ${(diffs.Easy || 0).toLocaleString()} • Medium: ${(diffs.Medium || 0).toLocaleString()} • Hard: ${(diffs.Hard || 0).toLocaleString()} • Advanced: ${(diffs.Advanced || 0).toLocaleString()}`
    );

    populateSubtopicDropdown();
    updateCategoryStatusText();
  } catch (err) {
    console.warn('Could not fetch live aptitude metadata:', err.message);
    populateSubtopicDropdown();
    updateCategoryStatusText();
  }
}

/**
 * Populate #filterTopic dropdown dynamically from live metadata (covering all 31 subtopics)
 */
function populateSubtopicDropdown() {
  const topicSelect = document.getElementById('filterTopic');
  const catSelect = document.getElementById('filterCategory');
  if (!topicSelect) return;

  const selectedCat = catSelect ? catSelect.value : 'all';
  const prevSub = topicSelect.value;
  topicSelect.innerHTML = '<option value="all">All Subtopics</option>';

  const subtopicsByTopic = aptitudeMeta?.subtopicsByTopic || null;

  if (selectedCat === 'all' && subtopicsByTopic) {
    // Render grouped optgroups for the 3 core topics (31 subtopics total)
    Object.keys(subtopicsByTopic).sort().forEach((topicName) => {
      const group = document.createElement('optgroup');
      group.label = topicName;
      const subs = subtopicsByTopic[topicName];
      Object.keys(subs).sort().forEach((subName) => {
        const opt = document.createElement('option');
        opt.value = subName;
        opt.textContent = `${subName} (${subs[subName]})`;
        group.appendChild(opt);
      });
      topicSelect.appendChild(group);
    });
  } else {
    const allowedSubs =
      selectedCat !== 'all'
        ? CATEGORY_TO_SUBTOPICS[selectedCat] || []
        : Object.values(CATEGORY_TO_SUBTOPICS).flat();
    const uniqueSubs = [...new Set(allowedSubs)];
    uniqueSubs.forEach((subName) => {
      const opt = document.createElement('option');
      opt.value = subName;
      opt.textContent = subName;
      topicSelect.appendChild(opt);
    });
  }

  // Preserve previous selection if still valid
  if ([...topicSelect.options].some((o) => o.value === prevSub)) {
    topicSelect.value = prevSub;
  } else {
    topicSelect.value = 'all';
  }
}

/**
 * Setup Event Listeners for Filters & Search
 */
function initFilterControls() {
  const catSelect = document.getElementById('filterCategory');
  const subSelect = document.getElementById('filterTopic');
  const diffSelect = document.getElementById('filterDifficulty');
  const searchInput = document.getElementById('searchQuestions');

  const onFilterChanged = () => {
    updateCategoryStatusText();
    if (currentAptitudeMode === 'explorer') {
      explorerPage = 1;
      loadExplorerQuestions(1);
    }
  };

  if (catSelect) {
    catSelect.addEventListener('change', () => {
      if (catSelect.value !== 'all') {
        activeCategory = catSelect.value;
      }
      populateSubtopicDropdown();
      onFilterChanged();
    });
  }

  if (subSelect) subSelect.addEventListener('change', onFilterChanged);
  if (diffSelect) diffSelect.addEventListener('change', onFilterChanged);

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerSearch();
      }
    });
    searchInput.addEventListener('input', () => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        updateCategoryStatusText();
        if (currentAptitudeMode === 'explorer') {
          explorerPage = 1;
          loadExplorerQuestions(1);
        }
      }, 400);
    });
  }
}

function triggerSearch() {
  updateCategoryStatusText();
  if (currentAptitudeMode !== 'explorer') {
    switchAptitudeMode('explorer');
  } else {
    explorerPage = 1;
    loadExplorerQuestions(1);
  }
}

function resetAllAptitudeFilters() {
  const catSelect = document.getElementById('filterCategory');
  const diffSelect = document.getElementById('filterDifficulty');
  const searchInput = document.getElementById('searchQuestions');
  if (catSelect) catSelect.value = 'all';
  populateSubtopicDropdown();
  const subSelect = document.getElementById('filterTopic');
  if (subSelect) subSelect.value = 'all';
  if (diffSelect) diffSelect.value = 'all';
  if (searchInput) searchInput.value = '';
  updateCategoryStatusText();

  if (currentAptitudeMode === 'explorer') {
    explorerPage = 1;
    loadExplorerQuestions(1);
  }
}

function updateCategoryStatusText() {
  const catSelect = document.getElementById('filterCategory');
  const subSelect = document.getElementById('filterTopic');
  const diffSelect = document.getElementById('filterDifficulty');
  const searchInput = document.getElementById('searchQuestions');
  const countEl = document.getElementById('filteredCount');
  if (!countEl) return;

  const total = aptitudeMeta?.totalQuestions || 5000;
  const cat = catSelect ? catSelect.value : 'all';
  const sub = subSelect ? subSelect.value : 'all';
  const diff = diffSelect ? diffSelect.value : 'all';
  const search = searchInput ? searchInput.value.trim() : '';

  const parts = [];
  if (cat !== 'all') parts.push(cat);
  if (sub !== 'all') parts.push(sub);
  if (diff !== 'all') parts.push(diff);
  if (search) parts.push(`"${search}"`);

  if (parts.length === 0) {
    countEl.textContent = `Ready across ${total.toLocaleString()} verified aptitude questions.`;
  } else {
    countEl.textContent = `Active Filter: ${parts.join(' • ')}`;
  }
}

/**
 * Shared filter query builder for both Explorer and Exam Launcher
 */
function buildAptitudeQueryParams({ page = 1, limit = 10, mode = 'standard' } = {}) {
  const catSelect = document.getElementById('filterCategory');
  const subSelect = document.getElementById('filterTopic');
  const diffSelect = document.getElementById('filterDifficulty');
  const searchInput = document.getElementById('searchQuestions');

  const params = new URLSearchParams();
  const cat = catSelect ? catSelect.value : 'all';
  const sub = subSelect ? subSelect.value : 'all';
  const diff = diffSelect ? diffSelect.value : 'all';
  const search = searchInput ? searchInput.value.trim() : '';

  if (cat && cat !== 'all') params.append('category', cat);
  if (sub && sub !== 'all') params.append('subtopic', sub);
  if (diff && diff !== 'all') params.append('difficulty', diff);
  if (search) params.append('search', search);
  if (mode && mode !== 'standard') params.append('mode', mode);

  params.append('page', String(page));
  params.append('limit', String(limit));
  return params;
}

function setElemText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function quickFilterCategory(catName) {
  const catSelect = document.getElementById('filterCategory');
  if (catSelect) {
    catSelect.value = catName;
    activeCategory = catName;
    populateSubtopicDropdown();
    updateCategoryStatusText();
    window.scrollTo({ top: 280, behavior: 'smooth' });
  }
}

/**
 * Switch Mode: 'test' vs 'explorer' vs 'history'
 */
function switchAptitudeMode(mode) {
  currentAptitudeMode = mode;

  const tabTest = document.getElementById('tabModeTest');
  const tabExplorer = document.getElementById('tabModeExplorer');
  const tabHistory = document.getElementById('tabModeHistory');
  if (tabTest) tabTest.classList.toggle('active', mode === 'test');
  if (tabExplorer) tabExplorer.classList.toggle('active', mode === 'explorer');
  if (tabHistory) tabHistory.classList.toggle('active', mode === 'history');

  const testOverview = document.getElementById('testModeOverview');
  const explorerContainer = document.getElementById('explorerModeContainer');
  const historyContainer = document.getElementById('historyModeContainer');
  const filterCard = document.getElementById('filterCardSection');

  if (testOverview) testOverview.style.display = mode === 'test' ? 'block' : 'none';
  if (explorerContainer) explorerContainer.style.display = mode === 'explorer' ? 'block' : 'none';
  if (historyContainer) historyContainer.style.display = mode === 'history' ? 'block' : 'none';
  if (filterCard) filterCard.style.display = mode === 'history' ? 'none' : 'block';

  document.querySelectorAll('.test-param-control').forEach((el) => {
    el.style.display = mode === 'test' ? 'block' : 'none';
  });

  const setupActionBtns = document.getElementById('testSetupActionBtns');
  if (setupActionBtns) {
    setupActionBtns.style.display = mode === 'test' ? 'flex' : 'none';
  }

  if (mode === 'explorer') {
    loadExplorerQuestions(explorerPage);
  } else if (mode === 'history') {
    loadTestHistory();
  }
}

// ==========================================
// 2. PAGINATED QUESTION BANK EXPLORER
// ==========================================

async function loadExplorerQuestions(page = 1) {
  const listEl = document.getElementById('explorerQuestionList');
  const pagBar = document.getElementById('explorerPaginationBar');
  const summaryEl = document.getElementById('explorerSummaryText');
  if (!listEl) return;

  explorerPage = Math.max(1, parseInt(page, 10) || 1);

  listEl.innerHTML = `
    <div class="card" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
      <div class="spinner" style="margin: 0 auto 0.75rem;"></div>
      <p>Loading page ${explorerPage} from the 5,000-question MongoDB bank...</p>
    </div>
  `;
  if (pagBar) pagBar.style.display = 'none';

  try {
    const params = buildAptitudeQueryParams({
      page: explorerPage,
      limit: explorerLimit,
      mode: 'standard'
    });
    const res = await window.api.get(`/aptitude/questions?${params.toString()}`);
    if (!res || !res.success) {
      throw new Error(res?.message || 'Failed to retrieve questions');
    }

    explorerQuestions = res.data || [];
    explorerSelections = {};
    explorerCheckedResults = {};

    const pag = res.pagination || {
      total: explorerQuestions.length,
      page: explorerPage,
      limit: explorerLimit,
      totalPages: 1,
      hasNextPage: false,
      hasPrevPage: false
    };

    explorerTotalPages = pag.totalPages || 1;
    explorerTotalItems = pag.total || 0;
    explorerPage = pag.page || 1;

    if (explorerQuestions.length === 0) {
      listEl.innerHTML = `
        <div class="card" style="text-align: center; padding: 3rem;">
          <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔍</div>
          <h4 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.35rem;">No Matching Questions Found</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.25rem;">
            Try clearing your search keyword or switching category/subtopic filters.
          </p>
          <button class="btn btn-sm btn-primary" onclick="resetAllAptitudeFilters()">Reset Filters</button>
        </div>
      `;
      if (summaryEl) summaryEl.textContent = '0 questions matched your current filters.';
      return;
    }

    const startIdx = (explorerPage - 1) * explorerLimit + 1;
    const endIdx = startIdx + explorerQuestions.length - 1;
    if (summaryEl) {
      summaryEl.textContent = `Showing ${startIdx.toLocaleString()} – ${endIdx.toLocaleString()} of ${explorerTotalItems.toLocaleString()} verified questions (Answers hidden until verified).`;
    }

    renderExplorerList();
    renderExplorerPagination(pag);
  } catch (err) {
    console.error('Explorer load error:', err);
    listEl.innerHTML = `
      <div class="card" style="text-align: center; padding: 2.5rem;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚠️</div>
        <h4 style="font-size: 1.1rem; font-weight: 700;">Failed to Load Questions</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">${escapeHtml(err.message || 'Server error')}</p>
        <button class="btn btn-sm btn-secondary" onclick="loadExplorerQuestions(${explorerPage})">Try Again</button>
      </div>
    `;
  }
}

function renderExplorerList() {
  const listEl = document.getElementById('explorerQuestionList');
  if (!listEl) return;

  const letters = ['A', 'B', 'C', 'D'];

  listEl.innerHTML = explorerQuestions
    .map((q, idx) => {
      const qCode = q.questionId || `#${(explorerPage - 1) * explorerLimit + idx + 1}`;
      const diffLower = (q.difficulty || 'medium').toLowerCase();
      const diffClass = diffLower === 'advanced' ? 'badge-advanced' : `badge-${diffLower}`;
      const marksLabel = `${q.marks || 1} ${(q.marks || 1) === 1 ? 'Mark' : 'Marks'}`;
      const selectedOpt = explorerSelections[idx];
      const checkRes = explorerCheckedResults[idx];

      return `
        <div class="study-q-card" id="expCard_${idx}">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.85rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              <span class="badge badge-primary" style="font-family: 'Fira Code', monospace;">${escapeHtml(qCode)}</span>
              <span style="font-size: 0.825rem; font-weight: 600; color: var(--text-muted);">${escapeHtml(q.category)}</span>
              ${q.subtopic ? `<span style="font-size: 0.825rem; color: var(--text-light);">• ${escapeHtml(q.subtopic)}</span>` : ''}
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span class="badge ${diffClass}">${escapeHtml(q.difficulty || 'Medium')}</span>
              <span class="badge" style="background: var(--bg-subtle); color: var(--text-main); border: 1px solid var(--border-color);">${marksLabel}</span>
            </div>
          </div>

          <div style="font-weight: 500; font-size: 1.02rem; line-height: 1.6; color: var(--text-main); margin-bottom: 1rem; white-space: pre-line;">${escapeHtml(q.question)}</div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.65rem; margin-bottom: 1rem;">
            ${(q.options || [])
              .map((opt, oIdx) => {
                let classes = 'option-item';
                let extraStyle = 'padding: 0.65rem 0.9rem; margin-bottom: 0;';
                if (checkRes) {
                  if (oIdx === checkRes.correctAnswer) {
                    extraStyle += ' border-color: var(--success); background: var(--success-light); color: #065f46;';
                  } else if (selectedOpt === oIdx && !checkRes.isCorrect) {
                    extraStyle += ' border-color: var(--danger); background: var(--danger-light); color: #991b1b;';
                  }
                } else if (selectedOpt === oIdx) {
                  classes += ' selected';
                }

                return `
                  <div class="${classes}" style="${extraStyle}" onclick="selectExplorerOption(${idx}, ${oIdx})">
                    <div class="option-letter">${letters[oIdx]}</div>
                    <div class="option-content">${escapeHtml(opt)}</div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
            <button type="button" class="btn btn-sm btn-primary" onclick="verifyExplorerAnswer(${idx})" ${checkRes ? 'disabled' : ''}>
              ${checkRes ? (checkRes.isCorrect ? '✅ Verified Correct' : '❌ Verified Incorrect') : 'Check Answer & View Explanation'}
            </button>
            ${
              checkRes
                ? `<span style="font-size: 0.85rem; font-weight: 700; color: ${checkRes.isCorrect ? 'var(--success)' : 'var(--danger)'};">
                    ${checkRes.isCorrect ? `+${checkRes.earnedMarks} Mark(s) Earned` : `Correct Answer: Option ${letters[checkRes.correctAnswer]}`}
                   </span>`
                : `<span style="font-size: 0.78rem; color: var(--text-light);">Select an option and check to reveal solution</span>`
            }
          </div>

          ${
            checkRes
              ? `<div class="explanation-box" style="margin-top: 1rem;">
                  <strong>Detailed Step-by-Step Explanation:</strong>
                  <p style="margin: 0.35rem 0 0 0; line-height: 1.6; white-space: pre-line;">${escapeHtml(checkRes.explanation)}</p>
                 </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');
}

function selectExplorerOption(qIdx, optIdx) {
  if (explorerCheckedResults[qIdx]) return; // Already verified
  explorerSelections[qIdx] = optIdx;
  renderExplorerList();
}

async function verifyExplorerAnswer(qIdx) {
  const q = explorerQuestions[qIdx];
  const selected = explorerSelections[qIdx];

  if (selected === undefined) {
    if (typeof showToast === 'function') {
      showToast('Please select one of the four options first.', 'warning');
    }
    return;
  }

  if (typeof window.api === 'undefined' || !window.api.isAuthenticated()) {
    if (typeof showToast === 'function') {
      showToast('Please sign in with your student account to verify answers and view explanations.', 'warning');
    }
    return;
  }

  try {
    const res = await window.api.post('/aptitude/check-answer', {
      questionId: q._id,
      selectedOption: selected
    });
    if (!res || !res.success || !res.data) {
      throw new Error(res?.message || 'Verification failed');
    }
    explorerCheckedResults[qIdx] = res.data;
    renderExplorerList();
  } catch (err) {
    if (typeof showToast === 'function') {
      showToast(err.message || 'Unable to verify answer.', 'error');
    }
  }
}

function renderExplorerPagination(pag) {
  const bar = document.getElementById('explorerPaginationBar');
  const info = document.getElementById('explorerPageInfo');
  const jumpInput = document.getElementById('explorerPageJumpInput');
  const firstBtn = document.getElementById('expFirstBtn');
  const prevBtn = document.getElementById('expPrevBtn');
  const nextBtn = document.getElementById('expNextBtn');
  const lastBtn = document.getElementById('expLastBtn');

  if (!bar) return;
  bar.style.display = 'flex';

  if (info) {
    info.textContent = `Page ${pag.page.toLocaleString()} of ${pag.totalPages.toLocaleString()} (${pag.total.toLocaleString()} Total Questions)`;
  }
  if (jumpInput) {
    jumpInput.max = String(pag.totalPages);
    jumpInput.value = String(pag.page);
  }
  if (firstBtn) firstBtn.disabled = !pag.hasPrevPage;
  if (prevBtn) prevBtn.disabled = !pag.hasPrevPage;
  if (nextBtn) nextBtn.disabled = !pag.hasNextPage;
  if (lastBtn) lastBtn.disabled = !pag.hasNextPage;
}

function goToExplorerPage(targetPage) {
  const clamped = Math.min(Math.max(1, parseInt(targetPage, 10) || 1), explorerTotalPages);
  loadExplorerQuestions(clamped);
  window.scrollTo({ top: 260, behavior: 'smooth' });
}

function jumpToExplorerPageInput() {
  const jumpInput = document.getElementById('explorerPageJumpInput');
  if (!jumpInput) return;
  const target = parseInt(jumpInput.value, 10);
  if (isNaN(target) || target < 1 || target > explorerTotalPages) {
    if (typeof showToast === 'function') {
      showToast(`Please enter a page number between 1 and ${explorerTotalPages}.`, 'warning');
    }
    return;
  }
  goToExplorerPage(target);
}

function changeExplorerLimit() {
  const sel = document.getElementById('explorerPerPage');
  explorerLimit = sel ? parseInt(sel.value, 10) || 10 : 10;
  explorerPage = 1;
  loadExplorerQuestions(1);
}

// ==========================================
// 3. TIMED EXAM, RANDOM PRACTICE & ADVANCED TEST
// ==========================================

/**
 * Start Timed Exam, Random Practice, or Advanced Aptitude Test
 */
async function startTest(mode = 'exam') {
  if (isTestActive) return;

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
  const subSelect = document.getElementById('filterTopic');
  const countSelect = document.getElementById('testQuestionCount');
  const timeSelect = document.getElementById('testTimeLimit');

  const selectedCat = catSelect ? catSelect.value : 'all';
  const selectedSub = subSelect ? subSelect.value : 'all';

  if (mode === 'advanced') {
    activeTestMode = 'advanced';
    activeCategory = selectedCat !== 'all' ? selectedCat : 'Advanced Aptitude';
  } else if (mode === 'random') {
    activeTestMode = 'random';
    activeCategory = selectedCat !== 'all' ? selectedCat : 'Mixed / All Topics';
  } else {
    activeTestMode = 'timed';
    activeCategory = selectedCat !== 'all' ? selectedCat : 'Mixed / All Topics';
  }
  activeSubtopic = selectedSub !== 'all' ? selectedSub : null;

  const rawCount = countSelect ? parseInt(countSelect.value, 10) : 10;
  const limit = Math.min(Math.max(isNaN(rawCount) ? 10 : rawCount, 1), 50);
  const minutes = timeSelect ? parseInt(timeSelect.value, 10) || 15 : 15;

  const queryMode = mode === 'advanced' ? 'advanced' : mode === 'random' ? 'random' : 'standard';
  const params = buildAptitudeQueryParams({ page: 1, limit, mode: queryMode });

  const actionBtns = document.querySelectorAll('#testSetupActionBtns button');
  actionBtns.forEach((b) => (b.disabled = true));

  try {
    const response = await window.api.get(`/aptitude/questions?${params.toString()}`);
    if (!response || !response.success || !response.data || response.data.length === 0) {
      throw new Error(response?.message || 'No questions matched your selected criteria.');
    }

    activeTestQuestions = response.data;
    currentIndex = 0;
    userAnswers = {};
    markedReview = {};
    evaluationResult = null;
    isTestActive = true;

    document.getElementById('testSetupSection').style.display = 'none';
    document.getElementById('testResultSection').style.display = 'none';
    document.getElementById('testRunnerSection').style.display = 'block';

    totalTestSeconds = minutes * 60;
    remainingSeconds = totalTestSeconds;
    startTimer();

    renderQuestion();
    renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (typeof showToast === 'function') {
      showToast(`Loaded ${activeTestQuestions.length} questions (${activeCategory}). Good luck!`, 'success');
    }
  } catch (error) {
    console.error('Failed to load test questions:', error);
    if (typeof showToast === 'function') {
      showToast(error.message || 'Failed to connect to backend server.', 'error');
    } else {
      alert(error.message || 'Error loading questions');
    }
  } finally {
    actionBtns.forEach((b) => (b.disabled = false));
  }
}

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
// 4. RENDER QUESTION & PALETTE
// ==========================================

function renderQuestion() {
  const q = activeTestQuestions[currentIndex];
  if (!q) return;

  setElemText('currentQuestionNum', currentIndex + 1);
  setElemText('totalQuestionNum', activeTestQuestions.length);
  setElemText('qDisplayNum', currentIndex + 1);
  setElemText('qCatTopic', `${q.category}${q.questionId ? ` (${q.questionId})` : ''}`);

  const subLabel = q.subtopic || q.topic;
  setElemText('qTopicPill', subLabel ? `• ${subLabel}` : '');

  const diffBadgeEl = document.getElementById('qDiffBadge');
  if (diffBadgeEl) {
    const diff = q.difficulty || 'Medium';
    diffBadgeEl.textContent = diff;
    diffBadgeEl.className = `badge ${diff.toLowerCase() === 'advanced' ? 'badge-advanced' : `badge-${diff.toLowerCase()}`}`;
  }

  const marksVal = q.marks || 1;
  setElemText('qMarksBadge', `${marksVal} ${marksVal === 1 ? 'Mark' : 'Marks'}`);

  const textEl = document.getElementById('questionText');
  if (textEl) textEl.textContent = q.question;

  const optionsEl = document.getElementById('optionsContainer');
  const letters = ['A', 'B', 'C', 'D'];
  const answered = userAnswers[currentIndex] !== undefined;
  const userChoice = userAnswers[currentIndex];

  if (optionsEl) {
    optionsEl.innerHTML = q.options
      .map((opt, idx) => {
        let classes = 'option-item';
        if (answered && userChoice === idx) classes += ' selected';

        return `
          <div class="${classes}" onclick="selectOption(${idx})">
            <div class="option-letter">${letters[idx]}</div>
            <div class="option-content">${escapeHtml(opt)}</div>
          </div>
        `;
      })
      .join('');
  }

  // Strictly keep pre-submission explanation hidden
  const explanationEl = document.getElementById('explanationContainer');
  if (explanationEl) {
    explanationEl.style.display = 'none';
  }

  const reviewBtn = document.getElementById('btnMarkReview');
  if (reviewBtn) {
    reviewBtn.textContent = markedReview[currentIndex] ? '★ Unmark Review' : '☆ Mark for Review';
  }

  const prevBtn = document.getElementById('btnPrevQuestion');
  if (prevBtn) prevBtn.disabled = currentIndex === 0;

  const nextBtn = document.getElementById('btnNextQuestion');
  if (nextBtn) {
    nextBtn.textContent =
      currentIndex === activeTestQuestions.length - 1 ? 'Review & Submit Test' : 'Next Question →';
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

  container.innerHTML = activeTestQuestions
    .map((q, idx) => {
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
    })
    .join('');

  const total = activeTestQuestions.length;
  const unvisited = total - answeredCount;

  setElemText('paletteAnsweredCount', `Ans: ${answeredCount}`);
  setElemText('paletteReviewCount', `Review: ${reviewCount}`);
  setElemText('paletteUnvisitedCount', `Left: ${unvisited}`);
}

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
// 5. TEST SUBMISSION & SERVER-SIDE SCORING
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

async function finishTest(isAutoSubmit = false) {
  if (isSubmitting) return;
  isSubmitting = true;
  clearInterval(testTimer);
  isTestActive = false;

  const answersPayload = activeTestQuestions.map((q, idx) => {
    const userChoice = userAnswers[idx];
    return {
      questionId: q._id || q.id,
      selectedOption: typeof userChoice === 'number' && userChoice >= 0 && userChoice <= 3 ? userChoice : null
    };
  });

  const elapsedSecs = Math.max(0, totalTestSeconds - remainingSeconds);
  const timeSpentStr = formatTime(elapsedSecs);

  const payload = {
    category: activeCategory,
    mode: activeTestMode,
    subtopic: activeSubtopic,
    timeTakenSeconds: elapsedSecs,
    answers: answersPayload
  };

  if (typeof showToast === 'function') {
    showToast('Submitting test to server for authoritative evaluation...', 'info');
  }

  try {
    const response = await window.api.post('/aptitude/submit', payload);

    if (!response || !response.success || !response.result) {
      throw new Error(response?.message || 'Server failed to evaluate the assessment.');
    }

    evaluationResult = response.result;
    displayEvaluationResult(evaluationResult, timeSpentStr);

    if (typeof showToast === 'function') {
      showToast(
        `Evaluation complete! Score: ${evaluationResult.score}/${evaluationResult.totalQuestions} (${evaluationResult.accuracy}% accuracy).`,
        'success'
      );
    }
  } catch (error) {
    console.error('Submission error:', error);
    if (typeof showToast === 'function') {
      showToast(`Submission failed: ${error.message || 'Network error'}. Please try again.`, 'error');
    } else {
      alert(`Submission failed: ${error.message}`);
    }

    isSubmitting = false;
    isTestActive = true;
    return;
  }

  isSubmitting = false;
}

function displayEvaluationResult(result, timeSpentStr) {
  document.getElementById('testRunnerSection').style.display = 'none';
  document.getElementById('testResultSection').style.display = 'block';

  const score = result.score;
  const total = result.totalQuestions;
  const accuracy = result.accuracy;
  const incorrect = result.incorrect !== undefined ? result.incorrect : result.attempted - score;
  const scorePct = total > 0 ? Math.round((score / total) * 100) : 0;

  const circleEl = document.getElementById('resultCircle');
  if (circleEl) circleEl.style.setProperty('--score-pct', scorePct);

  setElemText('resultScoreVal', `${score}/${total}`);
  if (result.totalMarks !== undefined && result.totalMarks !== null) {
    setElemText('resultMarksSub', `${result.earnedMarks || 0}/${result.totalMarks} Marks`);
  } else {
    setElemText('resultMarksSub', 'Total Score');
  }
  setElemText('resultAccuracyVal', `${accuracy}%`);
  setElemText('resultCorrectVal', score);
  setElemText('resultIncorrectVal', incorrect);
  setElemText('resultTimeTakenVal', timeSpentStr);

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

  renderQuestionReview('all');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 6. POST-SUBMISSION DETAILED REVIEW
// ==========================================

function filterReviewResults(filterType) {
  currentReviewFilter = filterType;
  document.querySelectorAll('.review-filter-btn').forEach((btn) => btn.classList.remove('active'));

  if (filterType === 'all') document.getElementById('btnRevAll')?.classList.add('active');
  if (filterType === 'incorrect') document.getElementById('btnRevInc')?.classList.add('active');
  if (filterType === 'correct') document.getElementById('btnRevCor')?.classList.add('active');
  if (filterType === 'unattempted') document.getElementById('btnRevUnatt')?.classList.add('active');

  renderQuestionReview(filterType);
}

function renderQuestionReview(filterType = 'all') {
  const container = document.getElementById('detailedReviewList');
  if (!container) return;

  if (!evaluationResult || !evaluationResult.details || evaluationResult.details.length === 0) {
    container.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-muted);">No evaluation details returned by server.</div>';
    return;
  }

  const letters = ['A', 'B', 'C', 'D'];

  const filteredDetails = evaluationResult.details
    .map((item, idx) => ({
      ...item,
      index: idx + 1
    }))
    .filter((item) => {
      const wasAttempted = item.selectedOption !== null && item.selectedOption !== undefined;
      if (filterType === 'correct') return wasAttempted && item.isCorrect;
      if (filterType === 'incorrect') return wasAttempted && !item.isCorrect;
      if (filterType === 'unattempted') return !wasAttempted;
      return true;
    });

  if (filteredDetails.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        No questions match the "${escapeHtml(filterType)}" review filter.
      </div>
    `;
    return;
  }

  container.innerHTML = filteredDetails
    .map((item) => {
      const wasAttempted = item.selectedOption !== null && item.selectedOption !== undefined;
      const itemMarks = item.marks || 1;
      let badgeClass = 'badge-success';
      let badgeText = `Correct (+${itemMarks})`;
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
              <span style="font-size: 0.85rem; color: var(--text-muted); margin-left: 0.5rem;">(${escapeHtml(item.subtopic || evaluationResult.category)})</span>
            </div>
            <span class="badge ${badgeClass}">${badgeText}</span>
          </div>

          <p style="font-weight: 500; font-size: 1.05rem; margin-bottom: 1rem; line-height: 1.6; white-space: pre-line;">${escapeHtml(item.question)}</p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1rem;">
            ${(item.options || [])
              .map((opt, oIdx) => {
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
                    <strong>${letters[oIdx]}.</strong> <span>${escapeHtml(opt)}</span>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div style="font-size: 0.875rem; margin-bottom: 0.5rem;">
            <strong>Your Answer:</strong> ${
              wasAttempted
                ? `<span style="font-weight: 600;">Option ${letters[item.selectedOption]} (${escapeHtml(item.options[item.selectedOption])})</span>`
                : '<span style="color: var(--text-muted); font-style: italic;">Did not answer</span>'
            }
          </div>

          <div style="font-size: 0.875rem; color: #166534; font-weight: 600; margin-bottom: 0.75rem;">
            <strong>Correct Answer:</strong> Option ${correctLetter} (${escapeHtml(correctOptText)})
          </div>

          <div class="explanation-box" style="margin-top: 0.5rem;">
            <strong>Detailed Explanation &amp; Steps:</strong>
            <p style="margin-top: 0.35rem; line-height: 1.6; white-space: pre-line;">${escapeHtml(item.explanation || 'No explanation provided.')}</p>
          </div>
        </div>
      `;
    })
    .join('');
}

function retakeTest() {
  document.getElementById('testResultSection').style.display = 'none';
  document.getElementById('testSetupSection').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 7. STUDENT TEST HISTORY CONTROLLER
// ==========================================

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
      <div class="spinner" style="margin: 0 auto 1rem;"></div>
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

    container.innerHTML = `
      <div class="card" style="padding: 0; overflow: hidden; border-radius: var(--radius-lg);">
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
            <thead>
              <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">#</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Category &amp; Mode</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Date &amp; Time</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Score &amp; Marks</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Accuracy</th>
                <th style="padding: 0.85rem 1.25rem; font-weight: 700;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${history
                .map((rec, idx) => {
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

                  const marksNote =
                    rec.totalMarks !== null && rec.totalMarks !== undefined
                      ? ` • ${rec.earnedMarks || 0}/${rec.totalMarks} marks`
                      : '';

                  return `
                    <tr style="border-bottom: 1px solid var(--border-color); transition: var(--transition);">
                      <td style="padding: 0.85rem 1.25rem; font-weight: 600; color: var(--text-muted);">${idx + 1}</td>
                      <td style="padding: 0.85rem 1.25rem; font-weight: 600;">
                        <span class="badge badge-primary" style="font-size: 0.8rem;">${escapeHtml(rec.category)}</span>
                        ${rec.mode ? `<span style="font-size: 0.75rem; color: var(--text-muted); margin-left: 0.35rem; text-transform: capitalize;">(${escapeHtml(rec.mode)})</span>` : ''}
                      </td>
                      <td style="padding: 0.85rem 1.25rem; color: var(--text-muted); font-size: 0.85rem;">${dateStr}</td>
                      <td style="padding: 0.85rem 1.25rem; font-weight: 700; color: var(--text-main); font-size: 1rem;">
                        ${rec.score} / ${rec.totalQuestions}
                        <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: normal; margin-left: 0.25rem;">(${pct}%${marksNote})</span>
                      </td>
                      <td style="padding: 0.85rem 1.25rem; font-weight: 700; color: var(--primary);">${rec.accuracy}%</td>
                      <td style="padding: 0.85rem 1.25rem;">
                        <span class="badge ${badgeClass}" style="font-size: 0.75rem;">${statusText}</span>
                      </td>
                    </tr>
                  `;
                })
                .join('')}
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
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.25rem;">${escapeHtml(err.message || 'Error communicating with backend server.')}</p>
        <button class="btn btn-secondary" onclick="loadTestHistory(true)">Try Again</button>
      </div>
    `;
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
