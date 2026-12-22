/**
 * Student Placement Preparation Portal
 * js/interview.js - Upgraded Interview Module Controller (Phase 2)
 *
 * Connects to backend /api/interview/* endpoints:
 * - Metadata: GET /api/interview/meta
 * - Paginated Questions: GET /api/interview/questions
 * - Student Progress Sync & Toggles: GET /api/interview/progress,
 *   POST /api/interview/progress/sync, /progress/bookmark, /progress/complete
 *
 * Security & Integrity:
 * - Loads questions dynamically via paginated API without embedding bulky datasets in client JS.
 * - Keeps answers/explanations completely omitted from DOM until student clicks Show Answer.
 * - Preserves existing localStorage bookmarks/read IDs and merges safely into MongoDB on login.
 */

(() => {
  'use strict';

  const DEFAULT_SUBJECTS = [
    'C Programming',
    'C++',
    'Java',
    'Python',
    'Object-Oriented Programming',
    'Data Structures and Algorithms',
    'DBMS',
    'SQL',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'HTML, CSS and JavaScript'
  ];

  const DEFAULT_USE_CASE_CATEGORIES = [
    'Problem-Solving Scenarios',
    'Software Development Scenarios',
    'Database and SQL Scenarios',
    'Operating System Scenarios',
    'Computer Networks Scenarios',
    'Java and Python Scenarios',
    'Data Structures and Algorithms Scenarios',
    'Debugging and Error Handling',
    'Teamwork and Project Management',
    'HR and Situational Interview Questions'
  ];

  const SECTION_INFO = {
    'Technical Interview Questions': {
      title: 'Technical Interview Questions',
      desc: '20 direct concept questions and 10 real-world use-case questions across 12 core subjects. Click "Show Answer" when ready.',
      filterLabel: 'Technical Subject (12)'
    },
    'Real-World Use Case Questions': {
      title: 'Real-World Use Case Questions',
      desc: '100 realistic scenario-based challenges across 10 engineering, debugging, teamwork, and HR categories.',
      filterLabel: 'Scenario Category (10)'
    },
    'Classic Interview Archive': {
      title: 'Classic Interview Archive',
      desc: 'Preserved curated placement archive covering foundational HR STAR answers and quick technical questions.',
      filterLabel: 'Archive Category'
    },
    all: {
      title: 'All Interview Questions',
      desc: 'Combined view spanning Technical Questions, Real-World Use Cases, and the Classic Interview Archive.',
      filterLabel: 'Subject / Category'
    }
  };

  const state = {
    section: 'Technical Interview Questions',
    category: 'all',
    questionType: 'all',
    difficulty: 'all',
    progressFilter: 'all', // 'all' | 'bookmarked' | 'completed'
    search: '',
    page: 1,
    limit: 10,
    totalPages: 1,
    totalMatching: 0,
    totalBankCount: 491,
    meta: null,
    questionsById: new Map(),
    revealedIds: new Set(),
    bookmarks: new Set(),
    completed: new Set(),
    inFlightIds: new Set(),
    searchDebounceTimer: null,
    activeFetchController: null
  };

  document.addEventListener('DOMContentLoaded', () => {
    initInterviewUpgrade();
  });

  async function initInterviewUpgrade() {
    loadLocalProgressIntoState();
    bindStaticControls();
    updateProgressHeaderUI();
    updateSectionBannerText();

    // Sync localStorage + MongoDB progress and metadata concurrently without blocking UI
    await Promise.all([loadInterviewMeta(), syncAndLoadProgress()]);

    populateCategoryOptions();
    updateQuestionTypeVisibility();
    await loadInterviewQuestions(1);
  }

  // =========================================================================
  // 1. LOCAL + MONGODB PROGRESS MIGRATION & SYNC
  // =========================================================================

  function loadLocalProgressIntoState() {
    let localBookmarks = [];
    let localCompleted = [];

    if (typeof getUserProgress === 'function') {
      const p = getUserProgress();
      localBookmarks = Array.isArray(p?.interview?.bookmarks) ? p.interview.bookmarks : [];
      localCompleted = Array.isArray(p?.interview?.readQuestions) ? p.interview.readQuestions : [];
    }

    // Also migrate any stray legacy array under STORAGE_KEYS.BOOKMARKS if present
    try {
      const rawExtra = localStorage.getItem('placement_interview_bookmarks');
      if (rawExtra) {
        const parsed = JSON.parse(rawExtra);
        if (Array.isArray(parsed)) {
          localBookmarks = [...new Set([...localBookmarks, ...parsed])];
        }
      }
    } catch {
      // Ignore malformed legacy storage safely
    }

    state.bookmarks = new Set(localBookmarks.map((id) => String(id).trim()).filter(Boolean));
    state.completed = new Set(localCompleted.map((id) => String(id).trim()).filter(Boolean));
  }

  function mirrorProgressToLocalStorage(incrementGoal = false) {
    if (typeof getUserProgress !== 'function' || typeof saveUserProgress !== 'function') return;

    const progress = getUserProgress();
    progress.interview = progress.interview || {};
    progress.interview.bookmarks = Array.from(state.bookmarks);
    progress.interview.readQuestions = Array.from(state.completed);

    if (incrementGoal && progress.dailyGoals) {
      const target = progress.dailyGoals.interviewTarget || 3;
      progress.dailyGoals.interviewDone = Math.min(target, (progress.dailyGoals.interviewDone || 0) + 1);
    }

    saveUserProgress(progress);
  }

  async function syncAndLoadProgress() {
    const syncBadge = document.getElementById('syncStatusBadge');
    const isAuth = typeof window.api !== 'undefined' && window.api.isAuthenticated();

    if (!isAuth) {
      if (syncBadge) syncBadge.textContent = '💾 Saved Locally (Log in to sync)';
      updateProgressHeaderUI();
      return;
    }

    try {
      const localBookmarks = Array.from(state.bookmarks);
      const localCompleted = Array.from(state.completed);

      let res;
      if (localBookmarks.length > 0 || localCompleted.length > 0) {
        // Non-destructive Set Union merge preserving both existing localStorage and MongoDB progress
        res = await window.api.post('/interview/progress/sync', {
          bookmarks: localBookmarks,
          completedQuestions: localCompleted
        });
      } else {
        res = await window.api.get('/interview/progress');
      }

      if (res && res.success && res.data) {
        state.bookmarks = new Set(res.data.bookmarks || []);
        state.completed = new Set(res.data.completedQuestions || []);
        mirrorProgressToLocalStorage(false);
        if (syncBadge) syncBadge.textContent = '☁ Synced with Profile';
      }
    } catch (err) {
      console.warn('Interview progress sync deferred cleanly:', err.message);
      if (syncBadge) syncBadge.textContent = '💾 Local Fallback Active';
    }

    updateProgressHeaderUI();
  }

  function updateProgressHeaderUI() {
    const total = state.totalBankCount || 491;
    const completedCount = state.completed.size;
    const bookmarkCount = state.bookmarks.size;
    const pct = total > 0 ? Math.min(100, Math.round((completedCount / total) * 100)) : 0;

    setText('progressCompletedText', `${completedCount} / ${total} Completed (${pct}%)`);
    setText('progressBookmarkedText', `★ ${bookmarkCount} Bookmarked`);

    const bar = document.getElementById('interviewProgressBar');
    if (bar) bar.style.width = `${pct}%`;
  }

  // =========================================================================
  // 2. METADATA & DYNAMIC FILTER POPULATION
  // =========================================================================

  async function loadInterviewMeta() {
    try {
      if (typeof window.api === 'undefined') return;
      const res = await window.api.get('/interview/meta');
      if (!res || !res.success || !res.data) return;

      state.meta = res.data;
      const total = res.data.totalQuestions || 491;
      const sections = res.data.sections || {};
      state.totalBankCount = total;

      setText('interviewTotalBadge', `${total.toLocaleString()} Verified Interview Questions`);
      setText('countSecTechnical', (sections['Technical Interview Questions'] || 0).toLocaleString());
      setText('countSecUseCase', (sections['Real-World Use Case Questions'] || 0).toLocaleString());
      setText('countSecArchive', (sections['Classic Interview Archive'] || 0).toLocaleString());
      setText('countSecAll', total.toLocaleString());

      updateProgressHeaderUI();
    } catch (err) {
      console.warn('Could not load interview metadata:', err.message);
      setText('interviewTotalBadge', 'Interview Question Bank');
    }
  }

  function populateCategoryOptions() {
    const select = document.getElementById('filterCategory');
    if (!select) return;

    const prevValue = state.category;
    const catsMap = state.meta?.categories || {};
    const options = [];

    if (state.section === 'Technical Interview Questions') {
      const subjects = state.meta?.technicalSubjects || DEFAULT_SUBJECTS;
      options.push({ value: 'all', label: `All Technical Subjects (${subjects.length})` });
      const groupBuckets = [
        { label: 'Programming Questions', match: ['C Programming', 'C++', 'Java', 'Python', 'Object-Oriented Programming', 'Data Structures and Algorithms'] },
        { label: 'Database Questions', match: ['DBMS', 'SQL'] },
        { label: 'Operating System Questions', match: ['Operating Systems'] },
        { label: 'Computer Networks Questions', match: ['Computer Networks'] },
        { label: 'Technical Interview Questions', match: ['Software Engineering', 'HTML, CSS and JavaScript'] }
      ];
      select.innerHTML = '';
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = `All Technical Subjects (${subjects.length})`;
      select.appendChild(defaultOpt);

      const used = new Set();
      groupBuckets.forEach((bucket) => {
        const items = subjects.filter((s) => bucket.match.includes(s));
        if (items.length === 0) return;
        const og = document.createElement('optgroup');
        og.label = bucket.label;
        items.forEach((subj) => {
          used.add(subj);
          const stat = catsMap[`Technical Interview Questions::${subj}`] || catsMap[subj];
          const countSuffix = stat && typeof stat.count === 'number' ? ` (${stat.count})` : '';
          const opt = document.createElement('option');
          opt.value = subj;
          opt.textContent = `${subj}${countSuffix}`;
          og.appendChild(opt);
        });
        select.appendChild(og);
      });
      subjects.filter((s) => !used.has(s)).forEach((subj) => {
        const opt = document.createElement('option');
        opt.value = subj;
        opt.textContent = subj;
        select.appendChild(opt);
      });

      state.category = [...select.options].some((o) => o.value === prevValue) ? prevValue : 'all';
      select.value = state.category;
      return;
    } else if (state.section === 'Real-World Use Case Questions') {
      const categories = state.meta?.useCaseCategories || DEFAULT_USE_CASE_CATEGORIES;
      select.innerHTML = '';
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = `All Scenario Categories (${categories.length})`;
      select.appendChild(defaultOpt);

      const hrItems = categories.filter((c) => c === 'HR and Situational Interview Questions' || c === 'Teamwork and Project Management');
      const dbItems = categories.filter((c) => c === 'Database and SQL Scenarios');
      const osItems = categories.filter((c) => c === 'Operating System Scenarios');
      const cnItems = categories.filter((c) => c === 'Computer Networks Scenarios');
      const progItems = categories.filter((c) => c === 'Java and Python Scenarios' || c === 'Data Structures and Algorithms Scenarios');
      const otherItems = categories.filter((c) => !hrItems.includes(c) && !dbItems.includes(c) && !osItems.includes(c) && !cnItems.includes(c) && !progItems.includes(c));

      [
        { label: 'HR Interview Questions', items: hrItems },
        { label: 'Programming Questions', items: progItems },
        { label: 'Database Questions', items: dbItems },
        { label: 'Operating System Questions', items: osItems },
        { label: 'Computer Networks Questions', items: cnItems },
        { label: 'Real-World Scenario Questions', items: otherItems }
      ].forEach((grp) => {
        if (grp.items.length === 0) return;
        const og = document.createElement('optgroup');
        og.label = grp.label;
        grp.items.forEach((cat) => {
          const stat = catsMap[`Real-World Use Case Questions::${cat}`] || catsMap[cat];
          const countSuffix = stat && typeof stat.count === 'number' ? ` (${stat.count})` : '';
          const opt = document.createElement('option');
          opt.value = cat;
          opt.textContent = `${cat}${countSuffix}`;
          og.appendChild(opt);
        });
        select.appendChild(og);
      });

      state.category = [...select.options].some((o) => o.value === prevValue) ? prevValue : 'all';
      select.value = state.category;
      return;
    } else if (state.section === 'Classic Interview Archive') {
      options.push({ value: 'all', label: 'All Archive Categories' });
      const archiveEntries = Object.values(catsMap)
        .filter((entry) => entry && entry.section === 'Classic Interview Archive' && entry.category)
        .sort((a, b) => a.category.localeCompare(b.category));
      if (archiveEntries.length > 0) {
        archiveEntries.forEach((entry) => {
          options.push({ value: entry.category, label: `${entry.category} (${entry.count})` });
        });
      } else {
        ['HR', 'C Programming', 'C++', 'Java', 'Python', 'DBMS', 'Operating Systems', 'Algorithms', 'OOP'].forEach((c) =>
          options.push({ value: c, label: c })
        );
      }
    } else {
      options.push({ value: 'all', label: 'All Subjects & Categories' });
      const techGroup = (state.meta?.technicalSubjects || DEFAULT_SUBJECTS).map((s) => ({
        value: s,
        label: s,
        group: 'Technical Subjects'
      }));
      const ucGroup = (state.meta?.useCaseCategories || DEFAULT_USE_CASE_CATEGORIES).map((c) => ({
        value: c,
        label: c,
        group: 'General Real-World Use Cases'
      }));

      select.innerHTML = '';
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'all';
      defaultOpt.textContent = 'All Subjects & Categories';
      select.appendChild(defaultOpt);

      [
        { label: 'HR Interview Questions', items: ucGroup.filter((i) => i.value === 'HR and Situational Interview Questions' || i.value === 'Teamwork and Project Management') },
        { label: 'Programming Questions', items: techGroup.filter((i) => ['C Programming', 'C++', 'Java', 'Python', 'Object-Oriented Programming', 'Data Structures and Algorithms'].includes(i.value)) },
        { label: 'Database Questions', items: [...techGroup.filter((i) => ['DBMS', 'SQL'].includes(i.value)), ...ucGroup.filter((i) => i.value === 'Database and SQL Scenarios')] },
        { label: 'Operating System Questions', items: [...techGroup.filter((i) => i.value === 'Operating Systems'), ...ucGroup.filter((i) => i.value === 'Operating System Scenarios')] },
        { label: 'Computer Networks Questions', items: [...techGroup.filter((i) => i.value === 'Computer Networks'), ...ucGroup.filter((i) => i.value === 'Computer Networks Scenarios')] },
        { label: 'Technical Interview Questions', items: techGroup.filter((i) => ['Software Engineering', 'HTML, CSS and JavaScript'].includes(i.value)) },
        { label: 'Real-World Scenario Questions', items: ucGroup.filter((i) => !['HR and Situational Interview Questions', 'Teamwork and Project Management', 'Database and SQL Scenarios', 'Operating System Scenarios', 'Computer Networks Scenarios'].includes(i.value)) }
      ].forEach((grp) => {
        if (grp.items.length === 0) return;
        const og = document.createElement('optgroup');
        og.label = grp.label;
        grp.items.forEach((item) => {
          const opt = document.createElement('option');
          opt.value = item.value;
          opt.textContent = item.label;
          og.appendChild(opt);
        });
        select.appendChild(og);
      });

      state.category = [...select.options].some((o) => o.value === prevValue) ? prevValue : 'all';
      select.value = state.category;
      return;
    }

    select.innerHTML = '';
    options.forEach((optItem) => {
      const opt = document.createElement('option');
      opt.value = optItem.value;
      opt.textContent = optItem.label;
      select.appendChild(opt);
    });

    state.category = options.some((o) => o.value === prevValue) ? prevValue : 'all';
    select.value = state.category;
  }

  function updateSectionBannerText() {
    const info = SECTION_INFO[state.section] || SECTION_INFO.all;
    setText('activeSectionTitle', info.title);
    setText('activeSectionDesc', info.desc);
    setText('filterCategoryLabel', info.filterLabel);
  }

  function updateQuestionTypeVisibility() {
    const group = document.getElementById('questionTypeGroup');
    const select = document.getElementById('filterQuestionType');
    if (!group || !select) return;

    if (state.section === 'Technical Interview Questions' || state.section === 'all') {
      group.style.opacity = '1';
      select.disabled = false;
    } else {
      state.questionType = 'all';
      select.value = 'all';
      select.disabled = true;
      group.style.opacity = '0.55';
    }
  }

  // =========================================================================
  // 3. EVENT LISTENERS & DELEGATED HANDLERS
  // =========================================================================

  function bindStaticControls() {
    // Section tabs
    document.querySelectorAll('.sec-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSection = btn.dataset.section;
        if (!nextSection || nextSection === state.section) return;

        document.querySelectorAll('.sec-tab-btn').forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        });

        state.section = nextSection;
        state.category = 'all';
        state.page = 1;
        state.revealedIds.clear();

        updateSectionBannerText();
        populateCategoryOptions();
        updateQuestionTypeVisibility();
        loadInterviewQuestions(1);
      });
    });

    // Select filters
    const catSelect = document.getElementById('filterCategory');
    if (catSelect) {
      catSelect.addEventListener('change', (e) => {
        state.category = e.target.value;
        loadInterviewQuestions(1);
      });
    }

    const typeSelect = document.getElementById('filterQuestionType');
    if (typeSelect) {
      typeSelect.addEventListener('change', (e) => {
        state.questionType = e.target.value;
        loadInterviewQuestions(1);
      });
    }

    const diffSelect = document.getElementById('filterDifficulty');
    if (diffSelect) {
      diffSelect.addEventListener('change', (e) => {
        state.difficulty = e.target.value;
        loadInterviewQuestions(1);
      });
    }

    const progSelect = document.getElementById('filterProgressStatus');
    const bookmarkBtn = document.getElementById('btnFilterBookmarks');

    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        state.progressFilter = e.target.value;
        syncBookmarkBtnUI();
        loadInterviewQuestions(1);
      });
    }

    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', () => {
        state.progressFilter = state.progressFilter === 'bookmarked' ? 'all' : 'bookmarked';
        if (progSelect) progSelect.value = state.progressFilter;
        syncBookmarkBtnUI();
        loadInterviewQuestions(1);
      });
    }

    // Debounced live search + explicit button & Enter key
    const searchInput = document.getElementById('searchInterview');
    const searchBtn = document.getElementById('btnSearchInterview');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        clearTimeout(state.searchDebounceTimer);
        state.searchDebounceTimer = setTimeout(() => {
          state.search = e.target.value.trim();
          loadInterviewQuestions(1);
        }, 300);
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(state.searchDebounceTimer);
          state.search = searchInput.value.trim();
          loadInterviewQuestions(1);
        }
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        clearTimeout(state.searchDebounceTimer);
        state.search = searchInput ? searchInput.value.trim() : '';
        loadInterviewQuestions(1);
      });
    }

    const resetBtn = document.getElementById('btnResetInterviewFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAllFilters);
    }

    // Per-page & pagination controls
    const perPageSelect = document.getElementById('interviewPerPage');
    if (perPageSelect) {
      perPageSelect.addEventListener('change', (e) => {
        state.limit = parseInt(e.target.value, 10) || 10;
        loadInterviewQuestions(1);
      });
    }

    document.getElementById('intFirstBtn')?.addEventListener('click', () => goToPage(1));
    document.getElementById('intPrevBtn')?.addEventListener('click', () => goToPage(state.page - 1));
    document.getElementById('intNextBtn')?.addEventListener('click', () => goToPage(state.page + 1));
    document.getElementById('intLastBtn')?.addEventListener('click', () => goToPage(state.totalPages));
    document.getElementById('intGoBtn')?.addEventListener('click', jumpToPageInput);

    document.getElementById('interviewPageJumpInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        jumpToPageInput();
      }
    });

    // Event Delegation on Questions Container (bound once to eliminate duplicate listeners)
    const listContainer = document.getElementById('interviewQuestionsList');
    if (listContainer) {
      listContainer.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        if (!actionBtn) return;

        const action = actionBtn.dataset.action;
        const qId = actionBtn.dataset.qid;

        if (action === 'toggle-answer' && qId) {
          handleToggleAnswer(qId, actionBtn);
        } else if (action === 'toggle-bookmark' && qId) {
          handleToggleProgress(qId, 'bookmark');
        } else if (action === 'toggle-complete' && qId) {
          handleToggleProgress(qId, 'complete');
        } else if (action === 'reset-filters') {
          resetAllFilters();
        } else if (action === 'retry-fetch') {
          loadInterviewQuestions(state.page);
        } else if (action === 'load-offline-archive') {
          renderOfflineArchiveFallback();
        }
      });
    }
  }

  function syncBookmarkBtnUI() {
    const bookmarkBtn = document.getElementById('btnFilterBookmarks');
    if (!bookmarkBtn) return;
    const active = state.progressFilter === 'bookmarked';
    bookmarkBtn.classList.toggle('btn-primary', active);
    bookmarkBtn.classList.toggle('btn-outline', !active);
    bookmarkBtn.textContent = active ? '★ Showing Bookmarked Only' : '★ View Bookmarked Only';
  }

  function resetAllFilters() {
    state.category = 'all';
    state.questionType = 'all';
    state.difficulty = 'all';
    state.progressFilter = 'all';
    state.search = '';

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };
    setVal('filterCategory', 'all');
    setVal('filterQuestionType', 'all');
    setVal('filterDifficulty', 'all');
    setVal('filterProgressStatus', 'all');
    setVal('searchInterview', '');

    syncBookmarkBtnUI();
    loadInterviewQuestions(1);
  }

  // =========================================================================
  // 4. PAGINATED API FETCHING & STATE RENDERING (LOADING / EMPTY / ERROR)
  // =========================================================================

  async function loadInterviewQuestions(targetPage = 1) {
    const container = document.getElementById('interviewQuestionsList');
    const paginationBar = document.getElementById('interviewPaginationBar');
    if (!container) return;

    state.page = Math.max(1, targetPage);

    // Handle local empty sets early for Bookmarked Only / Completed Only
    if (state.progressFilter === 'bookmarked' && state.bookmarks.size === 0) {
      state.totalMatching = 0;
      state.totalPages = 1;
      setText('interviewCountBadge', '0 Bookmarked Questions');
      if (paginationBar) paginationBar.style.display = 'none';
      container.innerHTML = buildEmptyStateHtml(
        'No Bookmarked Questions Yet',
        'Click "☆ Bookmark" on any interview question card to save it here for focused revision.'
      );
      return;
    }

    if (state.progressFilter === 'completed' && state.completed.size === 0) {
      state.totalMatching = 0;
      state.totalPages = 1;
      setText('interviewCountBadge', '0 Completed Questions');
      if (paginationBar) paginationBar.style.display = 'none';
      container.innerHTML = buildEmptyStateHtml(
        'No Completed Questions Yet',
        'Mark questions with "○ Mark Completed" as you master them to track your preparation progress.'
      );
      return;
    }

    // Cancel any previous overlapping API request cleanly (prevents stale search overwrites)
    if (state.activeFetchController) {
      state.activeFetchController.abort();
    }
    state.activeFetchController = typeof AbortController !== 'undefined' ? new AbortController() : null;

    renderLoadingState(container);
    if (paginationBar) paginationBar.style.display = 'none';

    try {
      const params = new URLSearchParams();
      params.set('page', String(state.page));
      params.set('limit', String(state.limit));

      if (state.section && state.section !== 'all') params.set('section', state.section);
      if (state.category && state.category !== 'all') params.set('category', state.category);
      if (state.questionType && state.questionType !== 'all') params.set('questionType', state.questionType);
      if (state.difficulty && state.difficulty !== 'all') params.set('difficulty', state.difficulty);
      if (state.search) params.set('search', state.search);

      if (state.progressFilter === 'bookmarked') {
        params.set('questionIds', Array.from(state.bookmarks).join(','));
      } else if (state.progressFilter === 'completed') {
        params.set('questionIds', Array.from(state.completed).join(','));
      }

      if (typeof window.api === 'undefined' || typeof window.api.getBaseUrl !== 'function' || typeof window.api.get !== 'function') {
        throw new Error('Shared API client is unavailable. Please ensure js/config.js and js/api.js are loaded.');
      }

      // Resolve base URL through the shared environment-aware API configuration
      window.api.getBaseUrl();

      const payload = await window.api.get(`/interview/questions?${params.toString()}`, {
        signal: state.activeFetchController ? state.activeFetchController.signal : undefined
      });

      if (!payload || !payload.success) {
        throw new Error(payload?.message || 'Failed to load interview questions.');
      }

      const questions = Array.isArray(payload.data) ? payload.data : [];
      const pag = payload.pagination || {};

      state.totalMatching = typeof pag.total === 'number' ? pag.total : questions.length;
      state.totalPages = Math.max(1, pag.totalPages || 1);
      state.page = Math.min(pag.page || state.page, state.totalPages);

      state.questionsById.clear();
      questions.forEach((q) => {
        if (q && q.questionId) {
          state.questionsById.set(q.questionId, q);
        }
      });

      updateResultCountBadge(questions.length);

      if (questions.length === 0) {
        container.innerHTML = buildEmptyStateHtml(
          'No Matching Questions Found',
          'Try adjusting your search keywords, subject, difficulty, or progress filter.'
        );
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      container.innerHTML = questions.map((q) => renderQuestionCardHtml(q)).join('');
      updatePaginationBar();
    } catch (err) {
      if (err && err.name === 'AbortError') return; // Intentionally superseded by newer query

      console.error('Failed to load interview questions:', err);
      setText('interviewCountBadge', 'Connection Error');
      if (paginationBar) paginationBar.style.display = 'none';
      renderErrorState(container, err?.message || 'Unable to connect to the Interview API.');
    }
  }

  function updateResultCountBadge(pageItemCount) {
    if (state.totalMatching === 0) {
      setText('interviewCountBadge', '0 Questions Found');
      return;
    }
    const startIdx = (state.page - 1) * state.limit + 1;
    const endIdx = startIdx + pageItemCount - 1;
    setText(
      'interviewCountBadge',
      `Showing ${startIdx}–${endIdx} of ${state.totalMatching.toLocaleString()} Questions`
    );
  }

  function updatePaginationBar() {
    const bar = document.getElementById('interviewPaginationBar');
    if (!bar) return;

    if (state.totalMatching <= state.limit && state.page === 1) {
      bar.style.display = 'none';
      return;
    }

    bar.style.display = 'flex';
    setText(
      'interviewPageInfo',
      `Page ${state.page} of ${state.totalPages} (${state.totalMatching.toLocaleString()} questions)`
    );

    const jumpInput = document.getElementById('interviewPageJumpInput');
    if (jumpInput) {
      jumpInput.max = String(state.totalPages);
      jumpInput.value = String(state.page);
    }

    const atStart = state.page <= 1;
    const atEnd = state.page >= state.totalPages;
    setDisabled('intFirstBtn', atStart);
    setDisabled('intPrevBtn', atStart);
    setDisabled('intNextBtn', atEnd);
    setDisabled('intLastBtn', atEnd);
  }

  function goToPage(pageNum) {
    const bounded = Math.max(1, Math.min(state.totalPages, pageNum));
    if (bounded === state.page) return;
    loadInterviewQuestions(bounded);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpToPageInput() {
    const input = document.getElementById('interviewPageJumpInput');
    if (!input) return;
    const parsed = parseInt(input.value, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      input.value = String(state.page);
      return;
    }
    goToPage(Math.min(state.totalPages, parsed));
  }

  // =========================================================================
  // 5. CARD RENDERING (ANSWERS OMITTED UNTIL USER CLICKS SHOW ANSWER)
  // =========================================================================

  function renderQuestionCardHtml(q) {
    const qId = q.questionId;
    const isBookmarked = state.bookmarks.has(qId);
    const isCompleted = state.completed.has(qId);
    const isRevealed = state.revealedIds.has(qId);

    const typeMeta = getQuestionTypeBadge(q.questionType);
    const diffClass = getDifficultyBadgeClass(q.difficulty);
    const promptText = formatPlainText(q.question || q.title || '');
    const titleText = formatPlainText(q.title || '');

    const showScenario =
      q.questionType === 'use_case' && (q.scenario || q.problemStatement);

    return `
      <article class="interview-q-card ${isCompleted ? 'is-completed' : ''}" id="card_${escapeAttr(qId)}">
        <div class="q-card-top">
          <div class="q-card-badges">
            <span class="q-id-pill">${escapeHtml(qId)}</span>
            <span class="badge badge-primary">${escapeHtml(q.category)}</span>
            ${q.topic ? `<span class="concept-chip">${escapeHtml(q.topic)}</span>` : ''}
            <span class="badge ${typeMeta.cssClass}">${typeMeta.label}</span>
            <span class="badge ${diffClass}">${escapeHtml(q.difficulty || 'Medium')}</span>
          </div>

          <div class="q-card-actions">
            <button type="button"
              class="btn btn-sm ${isBookmarked ? 'btn-warning' : 'btn-secondary'}"
              data-action="toggle-bookmark"
              data-qid="${escapeAttr(qId)}"
              aria-pressed="${isBookmarked ? 'true' : 'false'}">
              ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
            </button>
            <button type="button"
              class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-outline'}"
              data-action="toggle-complete"
              data-qid="${escapeAttr(qId)}"
              aria-pressed="${isCompleted ? 'true' : 'false'}">
              ${isCompleted ? '✓ Completed' : '○ Mark Completed'}
            </button>
          </div>
        </div>

        ${
          titleText && q.question && titleText.trim().toLowerCase() !== promptText.trim().toLowerCase()
            ? `<div style="font-size: 0.84rem; font-weight: 700; color: var(--primary); margin-bottom: 0.45rem;">${escapeHtml(titleText)}</div>`
            : ''
        }

        ${
          showScenario
            ? `
          <div class="scenario-box">
            ${q.scenario ? `<div><strong>Real-World Scenario:</strong> ${escapeHtml(q.scenario)}</div>` : ''}
            ${q.problemStatement ? `<div style="margin-top: 0.35rem;"><strong>Problem Statement:</strong> ${escapeHtml(q.problemStatement)}</div>` : ''}
          </div>
        `
            : ''
        }

        <h3 class="q-prompt-title"><span class="q-inline-label">Question:</span> ${escapeHtml(promptText)}</h3>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
          <button type="button"
            class="btn btn-sm ${isRevealed ? 'btn-secondary' : 'btn-primary'}"
            data-action="toggle-answer"
            data-qid="${escapeAttr(qId)}"
            aria-expanded="${isRevealed ? 'true' : 'false'}">
            ${isRevealed ? '🙈 Hide Answer' : '👁 Show Answer'}
          </button>

          ${
            !isRevealed
              ? `<span style="font-size: 0.78rem; color: var(--text-light);">Try answering yourself first before revealing solution &amp; example.</span>`
              : ''
          }
        </div>

        ${isRevealed ? buildAnswerPanelHtml(q) : ''}
      </article>
    `;
  }

  function buildAnswerPanelHtml(q) {
    const approachItems = Array.isArray(q.suggestedApproach) ? q.suggestedApproach.filter(Boolean) : [];
    const pointItems = Array.isArray(q.importantPoints) ? q.importantPoints.filter(Boolean) : [];
    const conceptTags = Array.isArray(q.technicalConcepts) ? q.technicalConcepts.filter(Boolean) : [];

    return `
      <div class="answer-panel" id="answer_${escapeAttr(q.questionId)}">
        ${
          q.interviewerExpects
            ? `
          <div class="answer-block answer-block-expects">
            <h5>🎯 What the Interviewer Expects</h5>
            <div>${escapeHtml(q.interviewerExpects)}</div>
          </div>
        `
            : ''
        }

        ${
          approachItems.length > 0
            ? `
          <div class="answer-block">
            <h5>🧭 Step-by-Step Suggested Approach</h5>
            <ol class="answer-list">
              ${approachItems.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
            </ol>
          </div>
        `
            : ''
        }

        <div class="answer-block answer-block-simple">
          <h5>✅ Simple Answer</h5>
          <div style="white-space: pre-line;">${escapeHtml(q.sampleAnswer || 'No answer provided.')}</div>
        </div>

        ${
          q.realWorldExample
            ? `
          <div class="answer-block answer-block-example">
            <h5>💡 Example</h5>
            <div style="white-space: pre-line;">${escapeHtml(q.realWorldExample)}</div>
          </div>
        `
            : ''
        }

        ${
          pointItems.length > 0
            ? `
          <div class="answer-block answer-block-points">
            <h5>📌 Key Points</h5>
            <ul class="answer-list">
              ${pointItems.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }

        ${
          conceptTags.length > 0
            ? `
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center;">
            <span style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); margin-right: 0.25rem;">Key Concepts:</span>
            ${conceptTags.map((tag) => `<span class="concept-chip">${escapeHtml(tag)}</span>`).join('')}
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  function handleToggleAnswer(qId) {
    const q = state.questionsById.get(qId);
    const card = document.getElementById(`card_${qId}`);
    if (!q || !card) return;

    const btn = card.querySelector('[data-action="toggle-answer"]');
    const existingPanel = card.querySelector('.answer-panel');

    if (state.revealedIds.has(qId)) {
      state.revealedIds.delete(qId);
      if (existingPanel) existingPanel.remove();
      if (btn) {
        btn.textContent = '👁 Show Answer';
        btn.classList.remove('btn-secondary');
        btn.classList.add('btn-primary');
        btn.setAttribute('aria-expanded', 'false');
      }
    } else {
      state.revealedIds.add(qId);
      if (!existingPanel) {
        card.insertAdjacentHTML('beforeend', buildAnswerPanelHtml(q));
      }
      if (btn) {
        btn.textContent = '🙈 Hide Answer';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-secondary');
        btn.setAttribute('aria-expanded', 'true');
      }
    }
  }

  // =========================================================================
  // 6. BOOKMARK & COMPLETED TOGGLES (MONGODB + LOCALSTORAGE)
  // =========================================================================

  async function handleToggleProgress(qId, kind) {
    const lockKey = `${kind}:${qId}`;
    if (state.inFlightIds.has(lockKey)) return;
    state.inFlightIds.add(lockKey);

    const targetSet = kind === 'bookmark' ? state.bookmarks : state.completed;
    const wasActive = targetSet.has(qId);

    // Apply optimistic state cleanly
    if (wasActive) {
      targetSet.delete(qId);
    } else {
      targetSet.add(qId);
    }

    updateCardActionButtonUI(qId, kind, !wasActive);
    updateProgressHeaderUI();

    const isAuth = typeof window.api !== 'undefined' && window.api.isAuthenticated();

    try {
      if (isAuth) {
        const endpoint =
          kind === 'bookmark' ? '/interview/progress/bookmark' : '/interview/progress/complete';
        const res = await window.api.post(endpoint, { questionId: qId });

        if (!res || !res.success || !res.data) {
          throw new Error(res?.message || 'Failed to save progress to server');
        }

        state.bookmarks = new Set(res.data.bookmarks || []);
        state.completed = new Set(res.data.completedQuestions || []);
      }

      mirrorProgressToLocalStorage(kind === 'complete' && !wasActive);
      updateProgressHeaderUI();

      if (typeof showToast === 'function') {
        if (kind === 'bookmark') {
          showToast(!wasActive ? 'Saved to bookmarks' : 'Removed from bookmarks', !wasActive ? 'success' : 'info');
        } else {
          showToast(!wasActive ? 'Marked as completed!' : 'Marked as uncompleted', !wasActive ? 'success' : 'info');
        }
      }

      // If viewing strictly filtered Bookmarked/Completed view and item was unchecked, refresh view cleanly
      if (
        wasActive &&
        ((kind === 'bookmark' && state.progressFilter === 'bookmarked') ||
          (kind === 'complete' && state.progressFilter === 'completed'))
      ) {
        await loadInterviewQuestions(state.page);
      }
    } catch (err) {
      // Revert optimistic mutation cleanly on API error
      if (wasActive) {
        targetSet.add(qId);
      } else {
        targetSet.delete(qId);
      }
      updateCardActionButtonUI(qId, kind, wasActive);
      updateProgressHeaderUI();

      if (typeof showToast === 'function') {
        showToast(err?.message || 'Could not update progress right now.', 'error');
      }
    } finally {
      state.inFlightIds.delete(lockKey);
    }
  }

  function updateCardActionButtonUI(qId, kind, isActive) {
    const card = document.getElementById(`card_${qId}`);
    if (!card) return;

    if (kind === 'bookmark') {
      const btn = card.querySelector('[data-action="toggle-bookmark"]');
      if (btn) {
        btn.classList.toggle('btn-warning', isActive);
        btn.classList.toggle('btn-secondary', !isActive);
        btn.textContent = isActive ? '★ Bookmarked' : '☆ Bookmark';
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
    } else {
      card.classList.toggle('is-completed', isActive);
      const btn = card.querySelector('[data-action="toggle-complete"]');
      if (btn) {
        btn.classList.toggle('btn-success', isActive);
        btn.classList.toggle('btn-outline', !isActive);
        btn.textContent = isActive ? '✓ Completed' : '○ Mark Completed';
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
    }
  }

  // =========================================================================
  // 7. LOADING, EMPTY, ERROR & OFFLINE ARCHIVE FALLBACK STATES
  // =========================================================================

  function renderLoadingState(container) {
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 3rem;">
        <div class="spinner" style="margin: 0 auto 1rem;"></div>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
          Loading interview questions from server...
        </p>
      </div>
    `;
  }

  function buildEmptyStateHtml(heading, subtext) {
    return `
      <div class="card" style="text-align: center; padding: 3rem 1.5rem;">
        <div style="font-size: 2.25rem; margin-bottom: 0.65rem;">🔎</div>
        <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.4rem;">${escapeHtml(heading)}</h3>
        <p style="color: var(--text-muted); font-size: 0.92rem; max-width: 520px; margin: 0 auto 1.25rem auto;">
          ${escapeHtml(subtext)}
        </p>
        <button type="button" class="btn btn-primary btn-sm" data-action="reset-filters">
          ↺ Clear Filters
        </button>
      </div>
    `;
  }

  function renderErrorState(container, msg) {
    const hasOfflineArchive = typeof window.InterviewData !== 'undefined';
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 2.75rem 1.5rem;">
        <div style="font-size: 2rem; margin-bottom: 0.65rem;">⚠️</div>
        <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--danger); margin-bottom: 0.4rem;">
          Could Not Load Interview Questions
        </h3>
        <p style="color: var(--text-muted); font-size: 0.92rem; max-width: 520px; margin: 0 auto 1.25rem auto;">
          ${escapeHtml(msg)}
        </p>
        <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary btn-sm" data-action="retry-fetch">
            🔄 Retry Loading
          </button>
          ${
            hasOfflineArchive
              ? `<button type="button" class="btn btn-outline btn-sm" data-action="load-offline-archive">
                  📚 Browse Offline Classic Archive (31)
                </button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderOfflineArchiveFallback() {
    const container = document.getElementById('interviewQuestionsList');
    if (!container || !window.InterviewData) return;

    const list = [];
    for (const [key, sec] of Object.entries(window.InterviewData)) {
      (sec.questions || []).forEach((q) => {
        list.push({
          questionId: q.id,
          section: 'Classic Interview Archive',
          category: q.category || sec.title,
          topic: sec.title,
          questionType: 'archive',
          difficulty: key === 'hr' ? 'Easy' : 'Medium',
          title: q.question,
          question: q.question,
          sampleAnswer: q.answer,
          realWorldExample: q.example || '',
          importantPoints: Array.isArray(q.keyPoints) && q.keyPoints.length > 0
            ? q.keyPoints
            : (q.tips ? [q.tips] : []),
          technicalConcepts: [q.category || key]
        });
      });
    }

    state.questionsById.clear();
    list.forEach((q) => state.questionsById.set(q.questionId, q));
    state.totalMatching = list.length;
    setText('interviewCountBadge', `${list.length} Classic Archive Questions (Offline Mode)`);
    container.innerHTML = list.map((q) => renderQuestionCardHtml(q)).join('');
  }

  // =========================================================================
  // 8. HELPERS
  // =========================================================================

  function getQuestionTypeBadge(type) {
    if (type === 'direct') {
      return { label: 'Direct Technical', cssClass: 'badge-type-direct' };
    }
    if (type === 'use_case') {
      return { label: 'Use-Case Scenario', cssClass: 'badge-type-usecase' };
    }
    return { label: 'Archive', cssClass: 'badge-type-archive' };
  }

  function getDifficultyBadgeClass(diff) {
    if (diff === 'Easy') return 'badge-diff-easy';
    if (diff === 'Hard') return 'badge-diff-hard';
    return 'badge-diff-medium';
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setDisabled(id, disabled) {
    const el = document.getElementById(id);
    if (el) el.disabled = !!disabled;
  }

  function formatPlainText(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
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

  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();
