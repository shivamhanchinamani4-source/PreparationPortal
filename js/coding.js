/**
 * Student Placement Preparation Portal
 * js/coding.js - Live Coding Problem Explorer & Interactive Workspace Controller
 *
 * Responsibilities:
 * - Fetches verified coding challenges from backend REST API (GET /api/coding/problems)
 * - Supports filtering by Difficulty, Topic, Language, and real-time search
 * - Workspace View: Authoritatively fetches problem details (GET /api/coding/problems/:id)
 * - Multi-Language Starter Code: Supports C, C++, Java, and Python with per-language code preservation
 * - In-Browser Code Editor: Monospace formatting, tab-indentation handling, and reset capabilities
 * - Remote Execution Integration:
 *     - Run Code: POST /api/coding/run (evaluates public sample test cases)
 *     - Submit Solution: POST /api/coding/submit (evaluates test suite, records submission)
 *     - Handles fail-closed Judge0 HTTP 503 with friendly student messaging
 * - Zero local execution fallback: Never executes student code locally (no eval, no child_process)
 * - Zero hidden test case leakage: Public APIs and UI never expose hidden test cases
 * - Preserves existing subject MCQ practice as an accessible secondary tab
 */

// State Management - Problem Explorer
let allProblems = [];
let filteredProblems = [];
let availableTopics = [];
let selectedProblemId = null;
let currentMode = 'live'; // 'live', 'workspace', or 'mcqs'
let searchDebounceTimer = null;

// State Management - Active Workspace
let activeProblemData = null;
let currentWorkspaceLang = 'python';
let studentCodePerLang = {}; // { 'c': '...', 'cpp': '...', 'java': '...', 'python': '...' }

// State Management - Preserved Secondary Tab (Subject MCQs)
let currentSubjectKey = 'c_programming';
let codingMcqAnswers = {};

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    initCodingExplorer();
    initCodingSubjectNav();
  });
}

/**
 * Initialize Coding Explorer
 */
function initCodingExplorer() {
  selectedProblemId = localStorage.getItem('selected_coding_problem_id') || null;
  loadCodingProblems();
}

/**
 * Switch top-level view between Live Problems and Core Subject MCQs
 */
function switchCodingMode(mode) {
  currentMode = mode;
  const tabLive = document.getElementById('tabLiveProblems');
  const tabMcqs = document.getElementById('tabSubjectMcqs');
  const liveSection = document.getElementById('liveCodingSection');
  const workspaceSection = document.getElementById('codingWorkspaceSection');
  const mcqsSection = document.getElementById('subjectMcqsSection');

  if (tabLive) tabLive.className = (mode === 'live' || mode === 'workspace') ? 'btn btn-primary' : 'btn btn-secondary';
  if (tabMcqs) tabMcqs.className = (mode === 'mcqs') ? 'btn btn-primary' : 'btn btn-secondary';

  if (liveSection) liveSection.style.display = (mode === 'live') ? 'block' : 'none';
  if (workspaceSection) workspaceSection.style.display = (mode === 'workspace') ? 'block' : 'none';
  if (mcqsSection) mcqsSection.style.display = (mode === 'mcqs') ? 'block' : 'none';

  if (mode === 'mcqs') {
    loadCurrentSubject();
  }
}

/**
 * Fetch problems from backend API using js/api.js
 */
async function loadCodingProblems() {
  const container = document.getElementById('problemsListContainer');
  const countBadge = document.getElementById('problemCountBadge');

  if (!container) return;

  container.innerHTML = `
    <div class="card" style="text-align: center; padding: 3.5rem 1.5rem; background: var(--bg-card);">
      <div class="spinner"></div>
      <p style="margin-top: 1.25rem; font-weight: 600; color: var(--text-main);">Loading coding challenges...</p>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Fetching verified problems from backend execution engine</p>
    </div>
  `;

  if (countBadge) countBadge.textContent = 'Loading...';

  const diffSelect = document.getElementById('filterDifficulty');
  const topicSelect = document.getElementById('filterTopic');
  const langSelect = document.getElementById('filterLanguage');

  const difficulty = diffSelect ? diffSelect.value : 'all';
  const topic = topicSelect ? topicSelect.value : 'all';
  const language = langSelect ? langSelect.value : 'all';

  const params = new URLSearchParams();
  if (difficulty && difficulty !== 'all') params.append('difficulty', difficulty);
  if (topic && topic !== 'all') params.append('topic', topic);
  if (language && language !== 'all') params.append('language', language);

  const queryString = params.toString() ? `?${params.toString()}` : '';

  try {
    const res = await window.api.get(`/coding/problems${queryString}`);

    if (!res || !Array.isArray(res.data)) {
      throw new Error(res?.message || 'Invalid response received from coding problems API');
    }

    allProblems = res.data;
    populateTopicFilter(allProblems);
    applySearchAndRender();
  } catch (err) {
    console.error('Error fetching coding problems:', err.message);

    const errorMessage = err.message || 'Server error while loading coding problems';

    container.innerHTML = `
      <div class="card" style="padding: 2.5rem 1.5rem; text-align: center; border-left: 4px solid var(--danger);">
        <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">⚠️</div>
        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
          Problem Explorer Unavailable
        </h3>
        <p style="color: var(--text-muted); max-width: 520px; margin: 0 auto 1.5rem; font-size: 0.95rem; line-height: 1.6;">
          ${escapeHtml(errorMessage)}
        </p>
        <button class="btn btn-primary" onclick="loadCodingProblems()" style="display: inline-flex; align-items: center; gap: 0.4rem;">
          <span>🔄</span> <span>Retry Connection</span>
        </button>
      </div>
    `;

    if (countBadge) countBadge.textContent = '0 Problems';
  }
}

/**
 * Dynamically populate Topic dropdown from problem records
 */
function populateTopicFilter(problems) {
  const topicSelect = document.getElementById('filterTopic');
  if (!topicSelect) return;

  const currentVal = topicSelect.value;
  const topicsSet = new Set();
  problems.forEach(p => {
    if (p.topic) topicsSet.add(p.topic);
  });

  availableTopics = Array.from(new Set([...availableTopics, ...Array.from(topicsSet)])).sort();

  topicSelect.innerHTML = '<option value="all">All Topics</option>' +
    availableTopics.map(t => `<option value="${escapeHtml(t)}" ${t === currentVal ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('');
}

function handleFilterChange() {
  loadCodingProblems();
}

function handleSearchInput() {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    applySearchAndRender();
  }, 200);
}

function applySearchAndRender() {
  const searchInput = document.getElementById('codingSearchInput');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  if (!query) {
    filteredProblems = [...allProblems];
  } else {
    filteredProblems = allProblems.filter(p => {
      const matchTitle = p.title && p.title.toLowerCase().includes(query);
      const matchTopic = p.topic && p.topic.toLowerCase().includes(query);
      const matchCategory = p.category && p.category.toLowerCase().includes(query);
      const matchDesc = p.description && p.description.toLowerCase().includes(query);
      return matchTitle || matchTopic || matchCategory || matchDesc;
    });
  }

  updateFilterSummary();
  renderProblemCards();
}

function updateFilterSummary() {
  const countBadge = document.getElementById('problemCountBadge');
  const summaryEl = document.getElementById('activeFiltersSummary');

  if (countBadge) {
    countBadge.textContent = `${filteredProblems.length} Problem${filteredProblems.length === 1 ? '' : 's'}`;
  }

  if (summaryEl) {
    const diff = document.getElementById('filterDifficulty')?.value;
    const topic = document.getElementById('filterTopic')?.value;
    const lang = document.getElementById('filterLanguage')?.value;
    const activeParts = [];

    if (diff && diff !== 'all') activeParts.push(`Difficulty: ${diff}`);
    if (topic && topic !== 'all') activeParts.push(`Topic: ${topic}`);
    if (lang && lang !== 'all') activeParts.push(`Language: ${lang.toUpperCase()}`);

    summaryEl.textContent = activeParts.length > 0 ? `(${activeParts.join(' • ')})` : '';
  }
}

function resetFilters() {
  const searchInput = document.getElementById('codingSearchInput');
  const diffSelect = document.getElementById('filterDifficulty');
  const topicSelect = document.getElementById('filterTopic');
  const langSelect = document.getElementById('filterLanguage');

  if (searchInput) searchInput.value = '';
  if (diffSelect) diffSelect.value = 'all';
  if (topicSelect) topicSelect.value = 'all';
  if (langSelect) langSelect.value = 'all';

  loadCodingProblems();
}

/**
 * Render Problem Cards in Explorer
 */
function renderProblemCards() {
  const container = document.getElementById('problemsListContainer');
  if (!container) return;

  if (filteredProblems.length === 0) {
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 3rem 1.5rem; background: var(--bg-card);">
        <div style="font-size: 2.25rem; margin-bottom: 0.75rem;">🔍</div>
        <h3 style="font-size: 1.2rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
          No Matching Coding Problems Found
        </h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; max-width: 440px; margin: 0 auto 1.25rem;">
          Try clearing your search keyword or relaxing the selected difficulty, topic, or language filters.
        </p>
        <button class="btn btn-sm btn-secondary" onclick="resetFilters()">
          Clear All Filters
        </button>
      </div>
    `;
    return;
  }

  const diffBorderColor = {
    'Easy': 'var(--success)',
    'Medium': 'var(--warning)',
    'Hard': 'var(--danger)'
  };

  container.innerHTML = filteredProblems.map((prob, idx) => {
    const isSelected = selectedProblemId === prob._id;
    const borderColor = diffBorderColor[prob.difficulty] || 'var(--primary)';

    const languagePills = (prob.supportedLanguages || ['c', 'cpp', 'java', 'python']).map(lang => {
      const labels = { c: 'C', cpp: 'C++', java: 'Java', python: 'Python' };
      return `<span class="badge" style="background: var(--bg-subtle); color: var(--text-main); font-size: 0.75rem; padding: 0.2rem 0.5rem; font-family: var(--font-mono); font-weight: 600;">${labels[lang] || lang}</span>`;
    }).join(' ');

    const sampleCount = Array.isArray(prob.sampleTestCases) ? prob.sampleTestCases.length : 0;

    return `
      <div class="card card-hover" style="margin-bottom: 1.25rem; border-left: 4px solid ${borderColor}; position: relative;" id="problemCard_${prob._id}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 0.75rem;">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge badge-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
              <span class="badge" style="background: var(--primary-light); color: var(--primary); font-weight: 600;">${escapeHtml(prob.category)}</span>
              <span style="font-size: 0.85rem; color: var(--text-muted);">Topic: <strong style="color: var(--text-main);">${escapeHtml(prob.topic)}</strong></span>
            </div>
            <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">
              ${idx + 1}. ${escapeHtml(prob.title)}
            </h3>
          </div>
          <div>
            <button class="btn btn-sm btn-primary" onclick="openProblemWorkspace('${prob._id}')" id="btnOpen_${prob._id}">
              Open Problem &rarr;
            </button>
          </div>
        </div>

        <p style="font-size: 0.925rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${escapeHtml(prob.description)}
        </p>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border-color); font-size: 0.825rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <span style="font-weight: 600; color: var(--text-muted);">Languages:</span>
            ${languagePills}
          </div>
          <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-light);">
            <span>${sampleCount} Sample Test Case${sampleCount === 1 ? '' : 's'}</span>
            ${isSelected ? '<span style="color: var(--success); font-weight: 700;">★ Active Problem</span>' : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Handle student selecting problem card (from explorer)
 */
function selectProblem(problemId) {
  openProblemWorkspace(problemId);
}

function showProblemSelectionModal(problem) {
  openProblemWorkspace(problem._id);
}

function closeProblemModal() {
  const modal = document.getElementById('problemSelectedModal');
  if (modal) modal.classList.remove('active');
}

function proceedToWorkspace() {
  closeProblemModal();
  if (selectedProblemId) {
    openProblemWorkspace(selectedProblemId);
  }
}

// =========================================================================
// CODING WORKSPACE ENGINE (PHASE 2.3)
// =========================================================================

/**
 * Open Coding Workspace for a problem
 * Authoritatively fetches problem details from backend
 */
async function openProblemWorkspace(problemId) {
  selectedProblemId = problemId;
  localStorage.setItem('selected_coding_problem_id', problemId);

  // Switch view to Workspace
  const liveSection = document.getElementById('liveCodingSection');
  const workspaceSection = document.getElementById('codingWorkspaceSection');
  const mcqsSection = document.getElementById('subjectMcqsSection');

  if (liveSection) liveSection.style.display = 'none';
  if (mcqsSection) mcqsSection.style.display = 'none';
  if (workspaceSection) workspaceSection.style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });

  await fetchAndRenderProblem(problemId);
}

/**
 * Exit Workspace back to Problem Explorer
 */
function exitWorkspace() {
  const liveSection = document.getElementById('liveCodingSection');
  const workspaceSection = document.getElementById('codingWorkspaceSection');

  if (workspaceSection) workspaceSection.style.display = 'none';
  if (liveSection) liveSection.style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderProblemCards();
}

/**
 * Fetch authoritative problem data from backend via GET /api/coding/problems/:id
 */
async function fetchAndRenderProblem(problemId) {
  const contentEl = document.getElementById('workspaceContent');
  const headerTitle = document.getElementById('workspaceHeaderTitle');
  const headerDiff = document.getElementById('workspaceHeaderDifficulty');

  if (!contentEl) return;

  contentEl.innerHTML = `
    <div class="card" style="text-align: center; padding: 4rem 1.5rem; background: var(--bg-card);">
      <div class="spinner"></div>
      <p style="margin-top: 1.25rem; font-weight: 600; color: var(--text-main);">Fetching problem details & starter templates...</p>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Contacting backend execution service</p>
    </div>
  `;

  try {
    const res = await window.api.get(`/coding/problems/${problemId}`);

    if (!res || !res.data) {
      throw new Error(res?.message || 'Problem details could not be retrieved');
    }

    activeProblemData = res.data;

    // Update breadcrumb header
    if (headerTitle) headerTitle.textContent = activeProblemData.title;
    if (headerDiff) {
      headerDiff.textContent = activeProblemData.difficulty;
      headerDiff.className = `badge badge-${activeProblemData.difficulty.toLowerCase()}`;
    }

    // Initialize per-language starter code cache
    studentCodePerLang = {};
    if (activeProblemData.starterCode) {
      const langs = ['c', 'cpp', 'java', 'python'];
      langs.forEach(l => {
        studentCodePerLang[l] = activeProblemData.starterCode[l] || '';
      });
    }

    // Default active language to first supported language or python
    const supported = activeProblemData.supportedLanguages || ['c', 'cpp', 'java', 'python'];
    currentWorkspaceLang = supported.includes('python') ? 'python' : supported[0];

    renderWorkspace(activeProblemData);
  } catch (err) {
    console.error('Error loading problem in workspace:', err.message);

    const errorMessage = err.message || 'Error loading problem details';

    contentEl.innerHTML = `
      <div class="card" style="padding: 2.5rem 1.5rem; text-align: center; border-left: 4px solid var(--danger);">
        <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">⚠️</div>
        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
          Could Not Load Problem
        </h3>
        <p style="color: var(--text-muted); max-width: 480px; margin: 0 auto 1.5rem; font-size: 0.95rem; line-height: 1.6;">
          ${escapeHtml(errorMessage)}
        </p>
        <div style="display: flex; justify-content: center; gap: 0.75rem;">
          <button class="btn btn-secondary" onclick="exitWorkspace()">Back to Problems</button>
          <button class="btn btn-primary" id="btnRetryProblemFetch">Retry</button>
        </div>
      </div>
    `;
    const retryProblemBtn = document.getElementById('btnRetryProblemFetch');
    if (retryProblemBtn) {
      retryProblemBtn.addEventListener('click', () => fetchAndRenderProblem(problemId));
    }
  }
}

/**
 * Render the Workspace Layout: Left Column (Description) + Right Column (Editor & Output)
 */
function renderWorkspace(problem) {
  const contentEl = document.getElementById('workspaceContent');
  if (!contentEl) return;

  const supported = problem.supportedLanguages || ['c', 'cpp', 'java', 'python'];
  const langLabels = { c: 'C (GCC)', cpp: 'C++ (G++)', java: 'Java (OpenJDK)', python: 'Python 3' };

  const languageOptions = supported.map(l =>
    `<option value="${l}" ${l === currentWorkspaceLang ? 'selected' : ''}>${langLabels[l] || l.toUpperCase()}</option>`
  ).join('');

  // Constraints HTML
  let constraintsHtml = '';
  if (Array.isArray(problem.constraints) && problem.constraints.length > 0) {
    constraintsHtml = `
      <div style="margin-bottom: 1.25rem;">
        <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
          ⚙️ Constraints
        </h4>
        <ul style="list-style: disc; padding-left: 1.25rem; font-size: 0.85rem; color: var(--text-muted); line-height: 1.6;">
          ${problem.constraints.map(c => `<li><code>${escapeHtml(c)}</code></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Public Sample Test Cases HTML
  let sampleCasesHtml = '';
  if (Array.isArray(problem.sampleTestCases) && problem.sampleTestCases.length > 0) {
    sampleCasesHtml = problem.sampleTestCases.map((tc, idx) => `
      <div style="background: var(--bg-subtle); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.85rem 1rem; margin-bottom: 0.85rem;">
        <strong style="font-size: 0.85rem; color: var(--primary); display: block; margin-bottom: 0.5rem;">
          Sample Case ${idx + 1}
        </strong>
        <div class="sample-case-io-grid" style="font-size: 0.825rem; font-family: var(--font-mono); margin-bottom: 0.5rem;">
          <div style="min-width: 0;">
            <span style="color: var(--text-muted); font-family: var(--font-sans); display: block; margin-bottom: 0.2rem; font-size: 0.75rem; font-weight: 600;">Input:</span>
            <pre style="background: var(--bg-card); padding: 0.5rem; border-radius: 4px; border: 1px solid var(--border-color); margin: 0; white-space: pre-wrap; overflow-x: auto; max-width: 100%;">${escapeHtml(tc.input)}</pre>
          </div>
          <div style="min-width: 0;">
            <span style="color: var(--text-muted); font-family: var(--font-sans); display: block; margin-bottom: 0.2rem; font-size: 0.75rem; font-weight: 600;">Expected Output:</span>
            <pre style="background: var(--bg-card); padding: 0.5rem; border-radius: 4px; border: 1px solid var(--border-color); margin: 0; white-space: pre-wrap; overflow-x: auto; max-width: 100%;">${escapeHtml(tc.output)}</pre>
          </div>
        </div>
        ${tc.explanation ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin: 0; font-family: var(--font-sans);"><strong>Explanation:</strong> ${escapeHtml(tc.explanation)}</p>` : ''}
      </div>
    `).join('');
  }

  contentEl.innerHTML = `
    <div class="workspace-layout">
      <!-- LEFT PANE: Authoritative Problem Details -->
      <div class="card" style="background: var(--bg-card);">
        <div style="border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 1rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
            <span class="badge badge-${problem.difficulty.toLowerCase()}">${problem.difficulty}</span>
            <span class="badge" style="background: var(--primary-light); color: var(--primary); font-weight: 600;">${escapeHtml(problem.category)}</span>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Topic: <strong style="color: var(--text-main);">${escapeHtml(problem.topic)}</strong></span>
          </div>
          <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.25rem;">
            ${escapeHtml(problem.title)}
          </h2>
        </div>

        <div style="margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.6; color: var(--text-main); white-space: pre-line;">
          ${escapeHtml(problem.description)}
        </div>

        <div style="margin-bottom: 1.25rem;">
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
            📥 Input Format
          </h4>
          <div style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.5; white-space: pre-line; background: var(--bg-subtle); padding: 0.75rem; border-radius: var(--radius-sm); border-left: 3px solid var(--primary);">
            ${escapeHtml(problem.inputFormat)}
          </div>
        </div>

        <div style="margin-bottom: 1.25rem;">
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
            📤 Output Format
          </h4>
          <div style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.5; white-space: pre-line; background: var(--bg-subtle); padding: 0.75rem; border-radius: var(--radius-sm); border-left: 3px solid var(--secondary);">
            ${escapeHtml(problem.outputFormat)}
          </div>
        </div>

        ${constraintsHtml}

        <div style="margin-top: 1.5rem;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">
            📋 Public Sample Test Cases
          </h4>
          ${sampleCasesHtml}
        </div>
      </div>

      <!-- RIGHT PANE: Code Editor & Execution Console -->
      <div>
        <div class="code-editor-wrapper">
          <div class="code-editor-header">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-size: 0.8rem; font-weight: 700; color: #94a3b8; text-transform: uppercase;">Language:</span>
              <select id="workspaceLangSelect" class="form-control" style="background: #1e293b; color: white; border: 1px solid #334155; padding: 0.3rem 0.6rem; font-size: 0.85rem; width: auto;" onchange="handleWorkspaceLanguageChange()">
                ${languageOptions}
              </select>
            </div>
            <div>
              <button class="btn btn-sm btn-outline" onclick="resetStarterCode()" style="color: #94a3b8; border-color: #334155; font-size: 0.75rem; padding: 0.25rem 0.6rem;" title="Reset code to default starter template">
                🔄 Reset Template
              </button>
            </div>
          </div>

          <textarea
            id="workspaceCodeEditor"
            class="code-editor-textarea"
            spellcheck="false"
            placeholder="Write your solution here..."
            onkeydown="handleEditorKeyDown(event)"
            oninput="handleEditorInput()"
          >${escapeHtml(studentCodePerLang[currentWorkspaceLang] || '')}</textarea>

          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; background: #0f172a; border-top: 1px solid #334155; flex-wrap: wrap; gap: 0.5rem;">
            <span style="font-size: 0.75rem; color: #64748b; font-family: var(--font-mono);">
              Tab key indents 4 spaces
            </span>
            <div style="display: flex; gap: 0.75rem;">
              <button class="btn btn-sm btn-outline" id="btnRunCode" onclick="runStudentCode()" style="background: #1e293b; color: white; border-color: #475569;">
                ▶ Run Code
              </button>
              <button class="btn btn-sm btn-success" id="btnSubmitCode" onclick="submitStudentCode()">
                🚀 Submit Solution
              </button>
            </div>
          </div>
        </div>

        <!-- Output / Verdict Panel -->
        <div class="workspace-output-panel" id="workspaceOutputPanel">
          ${renderInitialConsole(problem.sampleTestCases?.length || 0)}
        </div>
      </div>
    </div>
  `;
}

/**
 * Handle language switcher dropdown change
 * Preserves user edits across languages
 */
function handleWorkspaceLanguageChange() {
  const select = document.getElementById('workspaceLangSelect');
  const textarea = document.getElementById('workspaceCodeEditor');
  if (!select || !textarea) return;

  // Save current code to previous language cache
  studentCodePerLang[currentWorkspaceLang] = textarea.value;

  // Switch to new language
  currentWorkspaceLang = select.value;

  // Load starter code or previous edits for this language
  if (studentCodePerLang[currentWorkspaceLang] === undefined && activeProblemData?.starterCode) {
    studentCodePerLang[currentWorkspaceLang] = activeProblemData.starterCode[currentWorkspaceLang] || '';
  }

  textarea.value = studentCodePerLang[currentWorkspaceLang] || '';

  if (typeof showToast === 'function') {
    showToast(`Switched language to ${select.options[select.selectedIndex].text}`, 'info');
  }
}

/**
 * Reset code editor to default starter template
 */
function resetStarterCode() {
  const textarea = document.getElementById('workspaceCodeEditor');
  if (!textarea || !activeProblemData?.starterCode) return;

  const defaultStarter = activeProblemData.starterCode[currentWorkspaceLang] || '';
  studentCodePerLang[currentWorkspaceLang] = defaultStarter;
  textarea.value = defaultStarter;

  if (typeof showToast === 'function') {
    showToast('Starter code template reset to default', 'info');
  }
}

/**
 * Handle Tab key inside code editor (4-space indentation)
 */
function handleEditorKeyDown(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const textarea = e.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;

    textarea.value = value.substring(0, start) + '    ' + value.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + 4;
    handleEditorInput();
  }
}

/**
 * Handle editor input changes
 */
function handleEditorInput() {
  const textarea = document.getElementById('workspaceCodeEditor');
  if (textarea) {
    studentCodePerLang[currentWorkspaceLang] = textarea.value;
  }
}

/**
 * Initial empty state for output console
 */
function renderInitialConsole(sampleCount) {
  return `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color);">
      <span style="font-weight: 700; font-size: 0.9rem; color: var(--text-main);">Execution Console & Results</span>
      <span class="badge" style="background: var(--bg-subtle); color: var(--text-muted); font-size: 0.75rem;">Idle</span>
    </div>
    <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin: 0;">
      Click <strong>▶ Run Code</strong> to test your solution against ${sampleCount} public sample cases, or <strong>🚀 Submit Solution</strong> to evaluate against the complete test suite.
    </p>
  `;
}

/**
 * Run Code against public sample test cases (POST /api/coding/run)
 */
async function runStudentCode() {
  if (!window.api.isAuthenticated()) {
    if (typeof showToast === 'function') {
      showToast('Please sign in to execute code in the sandbox.', 'warning');
    }
    renderAuthRequiredPrompt();
    return;
  }

  const textarea = document.getElementById('workspaceCodeEditor');
  const outputPanel = document.getElementById('workspaceOutputPanel');
  const btn = document.getElementById('btnRunCode');

  const code = textarea ? textarea.value : '';
  if (!code || code.trim().length === 0) {
    if (typeof showToast === 'function') {
      showToast('Source code cannot be empty', 'error');
    }
    return;
  }

  // Set running state
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ Running...';
  }

  if (outputPanel) {
    outputPanel.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <div class="spinner"></div>
        <p style="margin-top: 1rem; font-weight: 600; color: var(--text-main); font-size: 0.9rem;">
          Executing solution in sandbox...
        </p>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
          Evaluating against public sample test cases
        </p>
      </div>
    `;
  }

  try {
    const res = await window.api.post('/coding/run', {
      problemId: activeProblemData._id,
      language: currentWorkspaceLang,
      code
    });

    renderRunResults(res);
  } catch (err) {
    if (err.status === 503) {
      renderJudge0UnavailablePanel('Code execution is temporarily unavailable. Please try again later.');
    } else {
      renderErrorOutput(err.message || 'Execution failed');
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '▶ Run Code';
    }
  }
}

/**
 * Submit Code solution against all test cases (POST /api/coding/submit)
 */
async function submitStudentCode() {
  if (!window.api.isAuthenticated()) {
    if (typeof showToast === 'function') {
      showToast('Please sign in to submit your solution.', 'warning');
    }
    renderAuthRequiredPrompt();
    return;
  }

  const textarea = document.getElementById('workspaceCodeEditor');
  const outputPanel = document.getElementById('workspaceOutputPanel');
  const btn = document.getElementById('btnSubmitCode');

  const code = textarea ? textarea.value : '';
  if (!code || code.trim().length === 0) {
    if (typeof showToast === 'function') {
      showToast('Source code cannot be empty', 'error');
    }
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ Submitting...';
  }

  if (outputPanel) {
    outputPanel.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <div class="spinner"></div>
        <p style="margin-top: 1rem; font-weight: 600; color: var(--text-main); font-size: 0.9rem;">
          Evaluating submission against full test suite...
        </p>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
          Running inside isolated execution sandbox
        </p>
      </div>
    `;
  }

  try {
    const res = await window.api.post('/coding/submit', {
      problemId: activeProblemData._id,
      language: currentWorkspaceLang,
      code
    });

    renderSubmitResults(res);

    // Step 5: Refresh coding progress data only after backend confirms Accepted status
    if (res && res.success && res.submission && res.submission.status === 'Accepted') {
      try {
        await refreshStudentCodingProgress();
      } catch (refreshErr) {
        console.warn('Could not refresh progress after submission:', refreshErr.message);
      }
    }
  } catch (err) {
    if (err.status === 503) {
      renderJudge0UnavailablePanel('Code execution is temporarily unavailable. Please try again later.');
    } else {
      renderErrorOutput(err.message || 'Submission failed');
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '🚀 Submit Solution';
    }
  }
}

/**
 * Render Run Code Results (Public Sample Cases)
 */
function renderRunResults(res) {
  const outputPanel = document.getElementById('workspaceOutputPanel');
  if (!outputPanel) return;

  const isAccepted = res.status === 'Accepted';
  const badgeClass = isAccepted ? 'badge-success' : 'badge-danger';

  let casesHtml = '';
  if (Array.isArray(res.results)) {
    casesHtml = res.results.map(r => `
      <div style="background: var(--bg-subtle); border-radius: var(--radius-sm); padding: 0.75rem 1rem; margin-bottom: 0.5rem; font-size: 0.825rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
          <strong style="color: var(--text-main);">Case ${r.caseIndex}:</strong>
          <span class="badge ${r.passed ? 'badge-success' : 'badge-danger'}" style="font-size: 0.75rem;">
            ${r.passed ? '✓ Passed' : `✕ ${escapeHtml(r.status || 'Failed')}`}
          </span>
        </div>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; line-height: 1.5;">
          <div><span style="color: var(--text-muted);">Input:</span> <code>${escapeHtml(r.input)}</code></div>
          <div><span style="color: var(--text-muted);">Expected:</span> <code>${escapeHtml(r.expectedOutput)}</code></div>
          <div><span style="color: var(--text-muted);">Your Output:</span> <code>${escapeHtml(r.actualOutput || '(no stdout)')}</code></div>
          ${r.compileOutput ? `<div style="color: var(--danger); margin-top: 0.25rem;"><span style="font-weight: 600;">Compile Error:</span> <pre style="margin: 0;">${escapeHtml(r.compileOutput)}</pre></div>` : ''}
          ${r.errorOutput ? `<div style="color: var(--danger); margin-top: 0.25rem;"><span style="font-weight: 600;">Stderr:</span> <pre style="margin: 0;">${escapeHtml(r.errorOutput)}</pre></div>` : ''}
        </div>
      </div>
    `).join('');
  }

  outputPanel.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); flex-wrap: wrap; gap: 0.5rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span class="badge ${badgeClass}" style="font-size: 0.85rem; padding: 0.25rem 0.6rem;">${escapeHtml(res.status || 'Evaluated')}</span>
        <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-main);">
          ${res.passedSamples} / ${res.totalSamples} Sample Cases Passed
        </span>
      </div>
      <span style="font-size: 0.75rem; color: var(--text-muted);">
        Max Time: ${res.maxExecutionTimeMs || 0} ms
      </span>
    </div>
    <div>${casesHtml}</div>
  `;
}

/**
 * Render Submit Results (Full Evaluation Verdict)
 */
function renderSubmitResults(res) {
  const outputPanel = document.getElementById('workspaceOutputPanel');
  if (!outputPanel) return;

  const sub = res.submission || {};
  const isAccepted = sub.status === 'Accepted';
  const badgeClass = isAccepted ? 'badge-success' : 'badge-danger';

  outputPanel.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); flex-wrap: wrap; gap: 0.5rem;">
      <span class="badge ${badgeClass}" style="font-size: 1rem; padding: 0.35rem 0.8rem;">
        ${escapeHtml(sub.status || 'Evaluated')}
      </span>
      <span style="font-size: 0.8rem; color: var(--text-muted);">
        Language: <strong>${escapeHtml((sub.language || currentWorkspaceLang).toUpperCase())}</strong> • Time: <strong>${sub.executionTimeMs || 0} ms</strong>
      </span>
    </div>

    <div style="background: ${isAccepted ? '#ecfdf5' : '#fef2f2'}; border: 1px solid ${isAccepted ? '#a7f3d0' : '#fecaca'}; border-radius: var(--radius-sm); padding: 1rem; margin-bottom: 0.75rem;">
      <div style="font-size: 1.15rem; font-weight: 800; color: ${isAccepted ? '#065f46' : '#991b1b'}; margin-bottom: 0.25rem;">
        ${sub.passedTestCases || 0} / ${sub.totalTestCases || 0} Test Cases Passed
      </div>
      <p style="font-size: 0.85rem; color: ${isAccepted ? '#047857' : '#b91c1c'}; margin: 0;">
        ${isAccepted ? '🎉 Congratulations! Your solution passed all test cases.' : 'Solution did not pass all test cases. Review your logic and edge cases.'}
      </p>
    </div>

    ${sub.compileOutput ? `
      <div style="margin-top: 0.75rem; background: #0f172a; padding: 0.75rem; border-radius: var(--radius-sm); color: #ef4444; font-family: var(--font-mono); font-size: 0.8rem;">
        <strong>Compiler Output:</strong>
        <pre style="margin: 0.35rem 0 0; white-space: pre-wrap;">${escapeHtml(sub.compileOutput)}</pre>
      </div>
    ` : ''}

    <div style="font-size: 0.75rem; color: var(--text-light); text-align: right; margin-top: 0.5rem;">
      Submission ID: <code>${escapeHtml(String(sub.id || ''))}</code>
    </div>
  `;
}

/**
 * Render fail-closed Judge0 unavailable panel
 */
function renderJudge0UnavailablePanel(message) {
  const outputPanel = document.getElementById('workspaceOutputPanel');
  if (!outputPanel) return;

  outputPanel.innerHTML = `
    <div style="background: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid var(--warning); border-radius: var(--radius-sm); padding: 1.25rem 1rem;">
      <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
        <span style="font-size: 1.5rem; line-height: 1;">⚠️</span>
        <div>
          <h4 style="font-size: 0.95rem; font-weight: 700; color: #92400e; margin-bottom: 0.25rem;">
            Code Execution Temporarily Unavailable
          </h4>
          <p style="font-size: 0.875rem; color: #b45309; line-height: 1.5; margin-bottom: 0.5rem;">
            ${escapeHtml(message)}
          </p>
          <p style="font-size: 0.8rem; color: #78350f; margin: 0;">
            The remote code execution sandbox is currently offline or unconfigured. You can still read problem specifications, write and refine your solution, or switch languages.
          </p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Render login required notification in output panel
 */
function renderAuthRequiredPrompt() {
  const outputPanel = document.getElementById('workspaceOutputPanel');
  if (!outputPanel) return;

  outputPanel.innerHTML = `
    <div style="background: var(--bg-subtle); border-left: 4px solid var(--primary); padding: 1.25rem 1rem; border-radius: var(--radius-sm); text-align: center;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">
        Authentication Required
      </h4>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">
        Please sign in with your student account to run test cases and submit your solutions.
      </p>
      <a href="login.html" class="btn btn-sm btn-primary">Sign In to Continue &rarr;</a>
    </div>
  `;
}

/**
 * Render general error output
 */
function renderErrorOutput(message) {
  const outputPanel = document.getElementById('workspaceOutputPanel');
  if (!outputPanel) return;

  outputPanel.innerHTML = `
    <div style="background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid var(--danger); padding: 1rem; border-radius: var(--radius-sm);">
      <strong style="color: var(--danger); font-size: 0.85rem; display: block; margin-bottom: 0.25rem;">Execution Error:</strong>
      <p style="font-size: 0.85rem; color: #991b1b; margin: 0;">${escapeHtml(message)}</p>
    </div>
  `;
}

// ==========================================
// PRESERVED SECONDARY TAB: CORE LANGUAGE MCQS
// ==========================================
function initCodingSubjectNav() {
  document.querySelectorAll('.coding-subject-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.coding-subject-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentSubjectKey = tab.dataset.subject;
      loadCurrentSubject();
    });
  });
}

function getSubjectData(key) {
  if (window.CodingSubjects && window.CodingSubjects[key]) {
    return window.CodingSubjects[key];
  }
  return window['Coding_' + key] || null;
}

function loadCurrentSubject() {
  const data = getSubjectData(currentSubjectKey);
  if (!data) return;

  const titleEl = document.getElementById('subjectTitle');
  const descEl = document.getElementById('subjectDescription');
  const mcqCountEl = document.getElementById('subjectMcqCount');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.description;
  if (mcqCountEl) mcqCountEl.textContent = `${data.mcqs.length} MCQs`;

  renderMcqs(data.mcqs);
}

function renderMcqs(mcqs) {
  const container = document.getElementById('codingMcqsList');
  if (!container) return;

  if (!mcqs || mcqs.length === 0) {
    container.innerHTML = '<p class="text-muted">No MCQs available for this subject yet.</p>';
    return;
  }

  const letters = ['A', 'B', 'C', 'D'];
  container.innerHTML = mcqs.map((q, idx) => {
    const userChoice = codingMcqAnswers[q.id];
    const isAnswered = (userChoice !== undefined);

    return `
      <div class="card" style="margin-bottom: 1.5rem;" id="card_${q.id}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
          <span style="font-weight: 700; color: var(--primary);">Q${idx + 1}. ${escapeHtml(q.topic)}</span>
          <span class="badge badge-${q.difficulty.toLowerCase()}">${q.difficulty}</span>
        </div>
        <p style="font-size: 1.05rem; font-weight: 500; margin-bottom: 1.25rem; white-space: pre-line;">${escapeHtml(q.question)}</p>
        
        <div class="options-list" style="margin-bottom: 1rem;">
          ${q.options.map((opt, oIdx) => {
            let optClass = 'option-item';
            if (isAnswered) {
              if (oIdx === q.answer) optClass += ' correct';
              else if (userChoice === oIdx) optClass += ' incorrect';
            }
            return `
              <div class="${optClass}" onclick="answerCodingMcq('${q.id}', ${oIdx}, ${q.answer})">
                <div class="option-letter">${letters[oIdx]}</div>
                <div>${escapeHtml(opt)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="explanation-box" id="expl_${q.id}" style="display: ${isAnswered ? 'block' : 'none'};">
          <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
        </div>
      </div>
    `;
  }).join('');
}

function answerCodingMcq(qid, chosenIdx, correctIdx) {
  if (codingMcqAnswers[qid] !== undefined) return;
  codingMcqAnswers[qid] = chosenIdx;

  if (typeof getUserProgress === 'function') {
    const progress = getUserProgress();
    if (progress && progress.coding) {
      progress.coding.attempted = (progress.coding.attempted || 0) + 1;
      if (chosenIdx === correctIdx) {
        progress.coding.solved = (progress.coding.solved || 0) + 1;
        if (progress.coding.bySubject) {
          progress.coding.bySubject[currentSubjectKey] = (progress.coding.bySubject[currentSubjectKey] || 0) + 1;
        }
        showToast('Correct answer! Keep it up!', 'success');
      } else {
        showToast('Incorrect answer. Check the explanation below.', 'error');
      }
      if (typeof saveUserProgress === 'function') {
        saveUserProgress(progress);
      }
    }
  }

  const data = getSubjectData(currentSubjectKey);
  if (data) renderMcqs(data.mcqs);
}

/**
 * Authoritatively refresh coding progress data from backend after a successful submission
 */
async function refreshStudentCodingProgress() {
  const apiClient = (typeof window !== 'undefined' && window.api) ? window.api : (typeof api !== 'undefined' ? api : null);
  if (!apiClient || !apiClient.isAuthenticated()) return null;

  try {
    const res = await apiClient.get('/coding/progress');
    if (res && res.success && res.data) {
      if (typeof getUserProgress === 'function' && typeof saveUserProgress === 'function') {
        const progress = getUserProgress();
        if (progress && progress.coding) {
          progress.coding.solved = res.data.uniqueSolvedCount;
          if (progress.dailyGoals) {
            progress.dailyGoals.codingDone = Math.min(
              progress.dailyGoals.codingTarget,
              (progress.dailyGoals.codingDone || 0) + 1
            );
          }
          saveUserProgress(progress);
        }
      }
      return res.data;
    }
  } catch (err) {
    console.warn('Failed to refresh student coding progress:', err.message);
  }
  return null;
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

// CommonJS export for Node automated tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    loadCodingProblems,
    populateTopicFilter,
    applySearchAndRender,
    selectProblem,
    resetFilters,
    switchCodingMode,
    openProblemWorkspace,
    exitWorkspace,
    fetchAndRenderProblem,
    renderWorkspace,
    handleWorkspaceLanguageChange,
    resetStarterCode,
    handleEditorKeyDown,
    handleEditorInput,
    runStudentCode,
    submitStudentCode,
    refreshStudentCodingProgress,
    renderJudge0UnavailablePanel
  };
}
