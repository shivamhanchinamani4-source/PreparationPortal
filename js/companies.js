/**
 * Student Placement Preparation Portal
 * js/companies.js - Top 10 Recruiters Controller
 */

let selectedCompanyId = 'tcs';

document.addEventListener('DOMContentLoaded', () => {
  initCompanyList();
  renderCompanyDetails(selectedCompanyId);
});

function initCompanyList() {
  const container = document.getElementById('companyTabsList');
  if (!container) return;

  const companies = window.CompaniesData || [];
  container.innerHTML = companies.map(c => `
    <button class="tab-btn ${c.id === selectedCompanyId ? 'active' : ''}" 
            onclick="selectCompany('${c.id}')" 
            id="tab_company_${c.id}">
      🏢 ${c.name.split(' ')[0]}
    </button>
  `).join('');
}

function selectCompany(id) {
  selectedCompanyId = id;
  document.querySelectorAll('#companyTabsList .tab-btn').forEach(btn => btn.classList.remove('active'));
  const currentTab = document.getElementById('tab_company_' + id);
  if (currentTab) currentTab.classList.add('active');
  renderCompanyDetails(id);
}

function renderCompanyDetails(id) {
  const container = document.getElementById('companyDetailsContainer');
  if (!container) return;

  const companies = window.CompaniesData || [];
  const comp = companies.find(c => c.id === id) || companies[0];
  if (!comp) return;

  container.innerHTML = `
    <!-- Header banner -->
    <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, #1e293b, #0f172a); color: white; border: none;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <span class="badge" style="background: rgba(255,255,255,0.15); color: #93c5fd; margin-bottom: 0.5rem;">${comp.category}</span>
          <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.35rem;">${comp.name}</h2>
          <p style="font-size: 1.05rem; color: #cbd5e1; font-style: italic;">"${comp.tagline}"</p>
        </div>
        <div>
          <strong style="display: block; font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.4rem;">Recruitment Roles & CTC:</strong>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            ${comp.roles.map(r => `<span class="badge badge-success" style="font-size: 0.8rem;">${r}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- 2 Column Overview & Eligibility -->
    <div class="grid-2" style="margin-bottom: 2rem;">
      <!-- Eligibility -->
      <div class="card">
        <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
          📋 Eligibility Criteria
        </h3>
        <ul style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.925rem;">
          <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
            <span style="color: var(--primary);">✓</span>
            <div><strong>Academic Cutoff:</strong> ${comp.eligibility.cgpa}</div>
          </li>
          <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
            <span style="color: var(--primary);">✓</span>
            <div><strong>Backlog Policy:</strong> ${comp.eligibility.backlogs}</div>
          </li>
          <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
            <span style="color: var(--primary);">✓</span>
            <div><strong>Education Gap Allowance:</strong> ${comp.eligibility.gaps}</div>
          </li>
          <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
            <span style="color: var(--primary);">✓</span>
            <div><strong>Eligible Disciplines:</strong> ${comp.eligibility.disciplines}</div>
          </li>
        </ul>
      </div>

      <!-- Selection Process -->
      <div class="card">
        <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
          🔄 Selection Process Workflow
        </h3>
        <div style="display: flex; flex-direction: column; gap: 0.85rem;">
          ${comp.selectionProcess.map(sp => `
            <div style="display: flex; gap: 0.75rem; align-items: flex-start;">
              <div style="width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--primary-light); color: var(--primary); font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; flex-shrink: 0;">
                ${sp.round}
              </div>
              <div>
                <strong style="font-size: 0.95rem; color: var(--text-main);">${sp.title}</strong>
                <span class="badge badge-info" style="margin-left: 0.4rem; font-size: 0.7rem;">${sp.type}</span>
                <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.2rem;">${sp.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Exam Pattern Table -->
    <div class="card" style="margin-bottom: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-main);">
          📊 Online Assessment Exam Pattern
        </h3>
        <span class="badge badge-warning">Total Duration: ${comp.examPattern.duration}</span>
      </div>
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; font-size: 0.925rem;">
          <thead>
            <tr style="background: var(--bg-subtle); border-bottom: 2px solid var(--border-color); text-align: left;">
              <th style="padding: 0.75rem 1rem;">Section Name</th>
              <th style="padding: 0.75rem 1rem;">Questions Count</th>
              <th style="padding: 0.75rem 1rem;">Time Allotted</th>
            </tr>
          </thead>
          <tbody>
            ${comp.examPattern.sections.map(sec => `
              <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: 0.75rem 1rem; font-weight: 600;">${sec.name}</td>
                <td style="padding: 0.75rem 1rem;">${sec.questions} MCQs</td>
                <td style="padding: 0.75rem 1rem;"><span class="badge badge-primary">${sec.time}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Technical and HR prep grids -->
    <div class="grid-2" style="margin-bottom: 2rem;">
      <div class="card">
        <h3 style="font-size: 1.15rem; font-weight: 700; color: #15803d; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
          💻 Technical Interview High-Yield Topics
        </h3>
        <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem;">
          ${comp.technicalPrep.map(item => `
            <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
              <span style="color: var(--success); font-weight: bold;">•</span>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="card">
        <h3 style="font-size: 1.15rem; font-weight: 700; color: #0284c7; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
          🤝 Frequently Asked HR Interview Questions
        </h3>
        <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem;">
          ${comp.hrPrep.map(q => `
            <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
              <span style="color: var(--secondary); font-weight: bold;">❓</span>
              <span style="font-weight: 500;">${q}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>

    <!-- Official recruitment disclaimer banner -->
    <div style="padding: 1rem 1.25rem; background: var(--warning-light); border: 1px solid rgba(245, 158, 11, 0.4); border-radius: var(--radius-md); font-size: 0.875rem; color: #92400e; display: flex; align-items: center; gap: 0.75rem;">
      <span style="font-size: 1.25rem;">⚠️</span>
      <div>
        <strong>Recruitment Policy Disclaimer:</strong> ${comp.disclaimer} Always verify the latest drive dates and CGPA requirements with your college placement cell and the official company careers portal.
      </div>
    </div>
  `;
}
