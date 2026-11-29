/**
 * Student Placement Preparation Portal
 * js/interview.js - Interview Preparation Controller
 */

let activeCategory = 'all';
let showOnlyBookmarks = false;
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  initInterviewTabs();
  renderInterviewQuestions();
});

function initInterviewTabs() {
  document.querySelectorAll('.interview-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.interview-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderInterviewQuestions();
    });
  });

  const searchInput = document.getElementById('searchInterview');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderInterviewQuestions();
    });
  }

  const bookmarkFilterBtn = document.getElementById('btnFilterBookmarks');
  if (bookmarkFilterBtn) {
    bookmarkFilterBtn.addEventListener('click', () => {
      showOnlyBookmarks = !showOnlyBookmarks;
      bookmarkFilterBtn.classList.toggle('btn-primary', showOnlyBookmarks);
      bookmarkFilterBtn.classList.toggle('btn-outline', !showOnlyBookmarks);
      renderInterviewQuestions();
    });
  }
}

function getAllInterviewQuestions() {
  const data = window.InterviewData || {};
  let list = [];
  for (const [key, section] of Object.entries(data)) {
    section.questions.forEach(q => {
      list.push({ ...q, sectionKey: key, sectionTitle: section.title });
    });
  }
  return list;
}

function renderInterviewQuestions() {
  const container = document.getElementById('interviewQuestionsList');
  if (!container) return;

  const all = getAllInterviewQuestions();
  const progress = getUserProgress();
  const readList = progress.interview?.readQuestions || [];
  const bookmarkList = progress.interview?.bookmarks || [];

  const filtered = all.filter(q => {
    if (activeCategory !== 'all' && q.sectionKey !== activeCategory) return false;
    if (showOnlyBookmarks && !bookmarkList.includes(q.id)) return false;
    if (searchQuery) {
      const matchQ = q.question.toLowerCase().includes(searchQuery);
      const matchA = q.answer.toLowerCase().includes(searchQuery);
      const matchC = q.category.toLowerCase().includes(searchQuery);
      if (!matchQ && !matchA && !matchC) return false;
    }
    return true;
  });

  const countBadge = document.getElementById('interviewCountBadge');
  if (countBadge) countBadge.textContent = `${filtered.length} Questions Displayed`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card" style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted); font-size: 1.1rem;">No questions match your current search or bookmark filter.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(q => {
    const isRead = readList.includes(q.id);
    const isBookmarked = bookmarkList.includes(q.id);

    return `
      <div class="accordion-item" id="item_${q.id}">
        <div class="accordion-header" onclick="toggleAccordion('${q.id}')">
          <div class="accordion-title">
            <span class="badge badge-primary">${q.category}</span>
            <span>${q.question}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem;" onclick="event.stopPropagation()">
            <button class="btn btn-sm ${isBookmarked ? 'btn-warning' : 'btn-secondary'}" onclick="toggleBookmark('${q.id}')" title="Bookmark">
              ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
            </button>
            <label style="display: flex; align-items: center; gap: 0.35rem; font-size: 0.825rem; cursor: pointer; color: var(--text-muted);">
              <input type="checkbox" ${isRead ? 'checked' : ''} onchange="toggleReadQuestion('${q.id}')"> Read
            </label>
            <span class="accordion-icon">▼</span>
          </div>
        </div>
        <div class="accordion-content">
          <div style="white-space: pre-line; margin-bottom: 1rem; color: var(--text-main);">${q.answer}</div>
          ${q.tips ? `<div class="answer-tip"><strong>💡 Pro-Tip:</strong> ${q.tips}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function toggleAccordion(id) {
  const item = document.getElementById('item_' + id);
  if (item) {
    item.classList.toggle('open');
  }
}

function toggleBookmark(id) {
  const progress = getUserProgress();
  progress.interview = progress.interview || {};
  progress.interview.bookmarks = progress.interview.bookmarks || [];

  const idx = progress.interview.bookmarks.indexOf(id);
  if (idx > -1) {
    progress.interview.bookmarks.splice(idx, 1);
    showToast('Removed from bookmarks', 'info');
  } else {
    progress.interview.bookmarks.push(id);
    showToast('Question saved to bookmarks', 'success');
  }

  saveUserProgress(progress);
  renderInterviewQuestions();
}

function toggleReadQuestion(id) {
  const progress = getUserProgress();
  progress.interview = progress.interview || {};
  progress.interview.readQuestions = progress.interview.readQuestions || [];

  const idx = progress.interview.readQuestions.indexOf(id);
  if (idx > -1) {
    progress.interview.readQuestions.splice(idx, 1);
  } else {
    progress.interview.readQuestions.push(id);
    progress.dailyGoals.interviewDone = Math.min(progress.dailyGoals.interviewTarget, (progress.dailyGoals.interviewDone || 0) + 1);
    showToast('Marked as reviewed!', 'success');
  }

  saveUserProgress(progress);
  renderInterviewQuestions();
}
