/**
 * Student Placement Preparation Portal
 * js/resume.js - Interactive Resume Builder & ATS Score Checker
 */

let currentTemplate = 'modern';

const sampleResumeData = {
  fullName: "Rahul Sharma",
  email: "rahul.sharma@email.com",
  phone: "+91 98765 43210",
  location: "Bangalore, India",
  linkedin: "linkedin.com/in/rahulsharma-cse",
  github: "github.com/rahul-codes",
  summary: "Enthusiastic and results-driven Final Year CSE student with strong foundations in Data Structures, Algorithms, Full-Stack Development, and Cloud infrastructure. Demonstrated ability to build scalable software solutions with experience deploying containerized REST APIs.",
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "National Institute of Technology",
      year: "2022 - 2026",
      score: "CGPA: 8.85 / 10.0"
    },
    {
      degree: "Higher Secondary (12th CBSE)",
      institution: "Delhi Public School",
      year: "2020 - 2022",
      score: "Percentage: 94.2%"
    }
  ],
  skills: {
    languages: "Java, C++, Python, JavaScript (ES6+), SQL",
    frameworks: "React, Node.js, Express, Spring Boot, Tailwind CSS",
    databases: "PostgreSQL, MongoDB, Redis",
    tools: "Git, GitHub, Docker, Postman, Linux/Unix"
  },
  projects: [
    {
      title: "Campus Placement Portal & Test Engine",
      tech: "JavaScript, HTML5, CSS3, LocalStorage API",
      bullets: [
        "Architected an interactive placement portal with 500+ verified aptitude questions and subject-wise coding modules.",
        "Implemented a real-time timed test engine with color-coded question palette and instant answer analytics.",
        "Designed ATS resume builder with real-time scoring algorithm and dynamic template switching."
      ]
    },
    {
      title: "Distributed File Sharing Microservice",
      tech: "Java, Spring Boot, Docker, PostgreSQL",
      bullets: [
        "Engineered RESTful microservices for concurrent file upload/download, decreasing latency by 28%.",
        "Configured connection pooling and indexed database queries to handle 500+ concurrent requests per second."
      ]
    }
  ],
  internships: [
    {
      role: "Software Engineering Intern",
      company: "TechNova Solutions",
      duration: "June 2025 - August 2025",
      bullets: [
        "Collaborated with senior engineers to optimize backend database queries, improving dashboard load times by 35%.",
        "Wrote 40+ unit and integration tests using JUnit and Mockito, raising code coverage from 68% to 89%."
      ]
    }
  ],
  certifications: [
    "AWS Certified Cloud Practitioner - Amazon Web Services (2025)",
    "Meta Front-End Developer Professional Certificate - Coursera"
  ],
  achievements: [
    "Global Rank 420 out of 15,000+ participants in TCS CodeVita Season 12",
    "Finalist at Smart India Hackathon (SIH 2024) under Smart Automation theme",
    "Solved 350+ algorithmic coding problems across LeetCode and GeeksforGeeks"
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initResumeForm();
  loadSavedResume();
});

function initResumeForm() {
  // Bind inputs for live update
  const inputs = document.querySelectorAll('#resumeForm input, #resumeForm textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      updatePreviewFromForm();
      calculateAtsScore();
    });
  });

  // Template buttons
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTemplate = btn.dataset.template;
      renderResumeSheet(getFormData());
    });
  });
}

function loadSavedResume() {
  const saved = getStoredData(STORAGE_KEYS.RESUME, null);
  if (saved && saved.data) {
    populateForm(saved.data);
  } else {
    // Fill with sample data automatically for beginner ease
    populateForm(sampleResumeData);
  }
  updatePreviewFromForm();
  calculateAtsScore();
}

function loadSampleResume() {
  populateForm(sampleResumeData);
  updatePreviewFromForm();
  calculateAtsScore();
  showToast('Sample CSE Resume loaded!', 'success');
}

function populateForm(data) {
  setVal('resName', data.fullName);
  setVal('resEmail', data.email);
  setVal('resPhone', data.phone);
  setVal('resLocation', data.location);
  setVal('resLinkedin', data.linkedin);
  setVal('resGithub', data.github);
  setVal('resSummary', data.summary);

  // Skills
  setVal('resLanguages', data.skills?.languages || '');
  setVal('resFrameworks', data.skills?.frameworks || '');
  setVal('resDatabases', data.skills?.databases || '');
  setVal('resTools', data.skills?.tools || '');

  // Education (simplified to multiline text)
  setVal('resEducation', data.education ? data.education.map(e => `${e.degree} | ${e.institution} | ${e.year} | ${e.score}`).join('\n') : '');

  // Projects
  setVal('resProjects', data.projects ? data.projects.map(p => `${p.title} (${p.tech})\n• ${p.bullets.join('\n• ')}`).join('\n\n') : '');

  // Internships
  setVal('resExperience', data.internships ? data.internships.map(i => `${i.role} at ${i.company} (${i.duration})\n• ${i.bullets.join('\n• ')}`).join('\n\n') : '');

  // Certifications & Achievements
  setVal('resCertifications', data.certifications ? data.certifications.join('\n') : '');
  setVal('resAchievements', data.achievements ? data.achievements.join('\n') : '');
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || '';
}

function getVal(id) {
  return document.getElementById(id)?.value.trim() || '';
}

function getFormData() {
  return {
    fullName: getVal('resName'),
    email: getVal('resEmail'),
    phone: getVal('resPhone'),
    location: getVal('resLocation'),
    linkedin: getVal('resLinkedin'),
    github: getVal('resGithub'),
    summary: getVal('resSummary'),
    skills: {
      languages: getVal('resLanguages'),
      frameworks: getVal('resFrameworks'),
      databases: getVal('resDatabases'),
      tools: getVal('resTools')
    },
    educationRaw: getVal('resEducation'),
    projectsRaw: getVal('resProjects'),
    experienceRaw: getVal('resExperience'),
    certificationsRaw: getVal('resCertifications'),
    achievementsRaw: getVal('resAchievements')
  };
}

function updatePreviewFromForm() {
  const data = getFormData();
  renderResumeSheet(data);
  saveResumeData(data);
}

function renderResumeSheet(data) {
  const container = document.getElementById('resumeSheetPreview');
  if (!container) return;

  const fontStyle = (currentTemplate === 'classic') ? "font-family: Georgia, serif;" : "font-family: 'Inter', sans-serif;";
  const primaryColor = (currentTemplate === 'modern') ? "#2563eb" : (currentTemplate === 'minimal' ? "#0f172a" : "#1e3a8a");

  container.style = fontStyle;
  container.innerHTML = `
    <!-- Resume Header -->
    <div style="text-align: center; border-bottom: 2px solid ${primaryColor}; padding-bottom: 1rem; margin-bottom: 1.25rem;">
      <h1 style="font-size: 1.75rem; font-weight: 800; color: ${primaryColor}; text-transform: uppercase; margin-bottom: 0.35rem; letter-spacing: 0.05em;">
        ${data.fullName || 'YOUR FULL NAME'}
      </h1>
      <div style="font-size: 0.85rem; color: #475569; display: flex; justify-content: center; flex-wrap: wrap; gap: 0.75rem;">
        ${data.email ? `<span>✉ ${data.email}</span>` : ''}
        ${data.phone ? `<span>📱 ${data.phone}</span>` : ''}
        ${data.location ? `<span>📍 ${data.location}</span>` : ''}
        ${data.linkedin ? `<span>🔗 ${data.linkedin}</span>` : ''}
        ${data.github ? `<span>💻 ${data.github}</span>` : ''}
      </div>
    </div>

    <!-- Professional Summary -->
    ${data.summary ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Professional Summary
        </h3>
        <p style="font-size: 0.85rem; line-height: 1.6; color: #334155;">${data.summary}</p>
      </div>
    ` : ''}

    <!-- Education -->
    ${data.educationRaw ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Education
        </h3>
        <div style="font-size: 0.85rem; line-height: 1.6; white-space: pre-line; color: #334155;">
          ${data.educationRaw}
        </div>
      </div>
    ` : ''}

    <!-- Technical Skills -->
    <div style="margin-bottom: 1.25rem;">
      <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
        Technical Skills
      </h3>
      <div style="font-size: 0.85rem; line-height: 1.6; color: #334155;">
        ${data.skills.languages ? `<div><strong>Languages:</strong> ${data.skills.languages}</div>` : ''}
        ${data.skills.frameworks ? `<div><strong>Frameworks & Libraries:</strong> ${data.skills.frameworks}</div>` : ''}
        ${data.skills.databases ? `<div><strong>Databases:</strong> ${data.skills.databases}</div>` : ''}
        ${data.skills.tools ? `<div><strong>Developer Tools:</strong> ${data.skills.tools}</div>` : ''}
      </div>
    </div>

    <!-- Projects -->
    ${data.projectsRaw ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Technical Projects
        </h3>
        <div style="font-size: 0.85rem; line-height: 1.6; white-space: pre-line; color: #334155;">
          ${data.projectsRaw}
        </div>
      </div>
    ` : ''}

    <!-- Experience / Internships -->
    ${data.experienceRaw ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Work Experience & Internships
        </h3>
        <div style="font-size: 0.85rem; line-height: 1.6; white-space: pre-line; color: #334155;">
          ${data.experienceRaw}
        </div>
      </div>
    ` : ''}

    <!-- Certifications -->
    ${data.certificationsRaw ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Certifications & Licenses
        </h3>
        <div style="font-size: 0.85rem; line-height: 1.6; white-space: pre-line; color: #334155;">
          ${data.certificationsRaw}
        </div>
      </div>
    ` : ''}

    <!-- Honors & Achievements -->
    ${data.achievementsRaw ? `
      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 0.95rem; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.25rem; margin-bottom: 0.5rem; letter-spacing: 0.04em;">
          Honors & Extracurriculars
        </h3>
        <div style="font-size: 0.85rem; line-height: 1.6; white-space: pre-line; color: #334155;">
          ${data.achievementsRaw}
        </div>
      </div>
    ` : ''}
  `;
}

// ==========================================
// ATS SCORING ALGORITHM & CHECKLIST
// ==========================================
function calculateAtsScore() {
  const data = getFormData();
  let score = 0;
  const checklist = [];

  // 1. Basic Contact Info (20 pts)
  const hasContact = !!(data.fullName && data.email && data.phone);
  if (hasContact) score += 20;
  checklist.push({
    title: "Full Contact Information (Name, Email, Phone)",
    pass: hasContact,
    hint: "Mandatory for campus recruiter communication"
  });

  // 2. Links / Online Presence (10 pts)
  const hasLinks = !!(data.linkedin || data.github);
  if (hasLinks) score += 10;
  checklist.push({
    title: "Professional Profiles (LinkedIn or GitHub)",
    pass: hasLinks,
    hint: "Showcases verified code repositories and networking profile"
  });

  // 3. Professional Summary (10 pts)
  const hasSummary = (data.summary && data.summary.length > 50);
  if (hasSummary) score += 10;
  checklist.push({
    title: "Objective or Professional Summary (>50 chars)",
    pass: hasSummary,
    hint: "Concise elevator pitch highlighting key competencies"
  });

  // 4. Categorized Technical Skills (15 pts)
  const hasSkills = !!(data.skills.languages && data.skills.frameworks);
  if (hasSkills) score += 15;
  checklist.push({
    title: "Categorized Technical Skills (Languages & Frameworks)",
    pass: hasSkills,
    hint: "ATS scanners parse keyword density for coding skills"
  });

  // 5. Technical Projects (20 pts)
  const hasProjects = (data.projectsRaw && data.projectsRaw.length > 100);
  if (hasProjects) score += 20;
  checklist.push({
    title: "Technical Projects with Descriptions",
    pass: hasProjects,
    hint: "Demonstrates practical engineering problem-solving"
  });

  // 6. Action Verbs & Metrics (15 pts)
  const fullText = JSON.stringify(data).toLowerCase();
  const actionVerbs = ['developed', 'engineered', 'built', 'implemented', 'optimized', 'architected', 'designed', 'collaborated', 'reduced', 'improved', 'deployed'];
  const verbCount = actionVerbs.filter(v => fullText.includes(v)).length;
  const hasMetrics = /\d+%|\d+ ms|\d+x|\d+ users/i.test(fullText);
  const actionPass = (verbCount >= 3 || hasMetrics);
  if (actionPass) score += 15;
  checklist.push({
    title: "Action Verbs & Quantifiable Results (e.g. %, ms, X)",
    pass: actionPass,
    hint: "Recruiters and ATS favor measurable outcomes"
  });

  // 7. Education & Certifications (10 pts)
  const hasEdu = !!(data.educationRaw && (data.certificationsRaw || data.achievementsRaw));
  if (hasEdu) score += 10;
  checklist.push({
    title: "Education and Certifications/Achievements",
    pass: hasEdu,
    hint: "Validates academic prerequisites and continuous learning"
  });

  // Update UI
  const badgeEl = document.getElementById('atsScoreBadge');
  const barEl = document.getElementById('atsScoreBar');
  if (badgeEl) badgeEl.textContent = `${score} / 100`;
  if (barEl) barEl.style.width = `${score}%`;

  // Render checklist
  const checkContainer = document.getElementById('atsChecklistItems');
  if (checkContainer) {
    checkContainer.innerHTML = checklist.map(c => `
      <div class="checklist-item ${c.pass ? 'pass' : 'fail'}">
        <span>${c.pass ? '✅' : '❌'}</span>
        <div>
          <strong style="color: ${c.pass ? 'var(--text-main)' : 'var(--text-muted)'};">${c.title}</strong>
          <div style="font-size: 0.75rem; color: var(--text-light);">${c.hint}</div>
        </div>
      </div>
    `).join('');
  }

  return score;
}

function saveResumeData(data) {
  const atsScore = calculateAtsScore();
  setStoredData(STORAGE_KEYS.RESUME, { data, atsScore, updatedAt: new Date().toISOString() });
}

function printResume() {
  window.print();
}
