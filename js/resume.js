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

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('DOMContentLoaded', () => {
    initResumeForm();
    loadSavedResume();
  });
}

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
      currentTemplate = btn.dataset.template || 'modern';
      const data = getFormData();
      renderResumeSheet(data);
      saveResumeData(data);
    });
  });
}

function loadSavedResume() {
  const saved = getStoredData(STORAGE_KEYS.RESUME, null);
  if (saved && saved.template) {
    currentTemplate = saved.template;
    if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
      document.querySelectorAll('.template-btn').forEach(btn => {
        if (btn.classList && typeof btn.classList.toggle === 'function') {
          btn.classList.toggle('active', btn.dataset?.template === currentTemplate);
        }
      });
    }
  }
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

  // Support both saved flat textarea strings (*Raw) and structured sampleResumeData arrays
  const educationText = data.educationRaw !== undefined
    ? data.educationRaw
    : (Array.isArray(data.education) ? data.education.map(e => `${e.degree} | ${e.institution} | ${e.year} | ${e.score}`).join('\n') : '');
  setVal('resEducation', educationText);

  const projectsText = data.projectsRaw !== undefined
    ? data.projectsRaw
    : (Array.isArray(data.projects) ? data.projects.map(p => `${p.title} (${p.tech})\n• ${p.bullets.join('\n• ')}`).join('\n\n') : '');
  setVal('resProjects', projectsText);

  const experienceText = data.experienceRaw !== undefined
    ? data.experienceRaw
    : (Array.isArray(data.internships) ? data.internships.map(i => `${i.role} at ${i.company} (${i.duration})\n• ${i.bullets.join('\n• ')}`).join('\n\n') : '');
  setVal('resExperience', experienceText);

  const certText = data.certificationsRaw !== undefined
    ? data.certificationsRaw
    : (Array.isArray(data.certifications) ? data.certifications.join('\n') : '');
  setVal('resCertifications', certText);

  const achText = data.achievementsRaw !== undefined
    ? data.achievementsRaw
    : (Array.isArray(data.achievements) ? data.achievements.join('\n') : '');
  setVal('resAchievements', achText);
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

function clearContainerChildren(el) {
  if (typeof el.replaceChildren === 'function') {
    el.replaceChildren();
  } else {
    el.textContent = '';
  }
}

function appendResumeSection(parent, headingText, primaryColor, bodyText, isParagraph = false) {
  const wrapper = document.createElement('div');
  wrapper.style.marginBottom = '1.25rem';

  const heading = document.createElement('h3');
  heading.style.fontSize = '0.95rem';
  heading.style.fontWeight = '700';
  heading.style.color = primaryColor;
  heading.style.textTransform = 'uppercase';
  heading.style.borderBottom = '1px solid #cbd5e1';
  heading.style.paddingBottom = '0.25rem';
  heading.style.marginBottom = '0.5rem';
  heading.style.letterSpacing = '0.04em';
  heading.textContent = headingText;
  wrapper.appendChild(heading);

  const body = document.createElement(isParagraph ? 'p' : 'div');
  body.style.fontSize = '0.85rem';
  body.style.lineHeight = '1.6';
  body.style.color = '#334155';
  if (!isParagraph) {
    body.style.whiteSpace = 'pre-line';
  }
  body.textContent = bodyText;
  wrapper.appendChild(body);

  parent.appendChild(wrapper);
}

function appendSkillRow(parent, label, valueText) {
  if (!valueText) return;
  const row = document.createElement('div');
  const strong = document.createElement('strong');
  strong.textContent = `${label}:`;
  row.appendChild(strong);
  row.appendChild(document.createTextNode(` ${valueText}`));
  parent.appendChild(row);
}

function renderResumeSheet(data) {
  const container = document.getElementById('resumeSheetPreview');
  if (!container) return;

  const fontFamily = (currentTemplate === 'classic') ? 'Georgia, serif' : "'Inter', sans-serif";
  const primaryColor = (currentTemplate === 'modern') ? '#2563eb' : (currentTemplate === 'minimal' ? '#0f172a' : '#1e3a8a');

  container.style.fontFamily = fontFamily;
  clearContainerChildren(container);

  // Resume Header
  const header = document.createElement('div');
  header.style.textAlign = 'center';
  header.style.borderBottom = `2px solid ${primaryColor}`;
  header.style.paddingBottom = '1rem';
  header.style.marginBottom = '1.25rem';

  const h1 = document.createElement('h1');
  h1.style.fontSize = '1.75rem';
  h1.style.fontWeight = '800';
  h1.style.color = primaryColor;
  h1.style.textTransform = 'uppercase';
  h1.style.marginBottom = '0.35rem';
  h1.style.letterSpacing = '0.05em';
  h1.textContent = data.fullName || 'YOUR FULL NAME';
  header.appendChild(h1);

  const contactRow = document.createElement('div');
  contactRow.style.fontSize = '0.85rem';
  contactRow.style.color = '#475569';
  contactRow.style.display = 'flex';
  contactRow.style.justifyContent = 'center';
  contactRow.style.flexWrap = 'wrap';
  contactRow.style.gap = '0.75rem';

  [
    data.email ? `✉ ${data.email}` : '',
    data.phone ? `📱 ${data.phone}` : '',
    data.location ? `📍 ${data.location}` : '',
    data.linkedin ? `🔗 ${data.linkedin}` : '',
    data.github ? `💻 ${data.github}` : ''
  ].filter(Boolean).forEach((itemText) => {
    const span = document.createElement('span');
    span.textContent = itemText;
    contactRow.appendChild(span);
  });

  header.appendChild(contactRow);
  container.appendChild(header);

  // Professional Summary
  if (data.summary) {
    appendResumeSection(container, 'Professional Summary', primaryColor, data.summary, true);
  }

  // Education
  if (data.educationRaw) {
    appendResumeSection(container, 'Education', primaryColor, data.educationRaw, false);
  }

  // Technical Skills
  const skillsSection = document.createElement('div');
  skillsSection.style.marginBottom = '1.25rem';
  const skillsH3 = document.createElement('h3');
  skillsH3.style.fontSize = '0.95rem';
  skillsH3.style.fontWeight = '700';
  skillsH3.style.color = primaryColor;
  skillsH3.style.textTransform = 'uppercase';
  skillsH3.style.borderBottom = '1px solid #cbd5e1';
  skillsH3.style.paddingBottom = '0.25rem';
  skillsH3.style.marginBottom = '0.5rem';
  skillsH3.style.letterSpacing = '0.04em';
  skillsH3.textContent = 'Technical Skills';
  skillsSection.appendChild(skillsH3);

  const skillsBody = document.createElement('div');
  skillsBody.style.fontSize = '0.85rem';
  skillsBody.style.lineHeight = '1.6';
  skillsBody.style.color = '#334155';
  const skills = data.skills || {};
  appendSkillRow(skillsBody, 'Languages', skills.languages);
  appendSkillRow(skillsBody, 'Frameworks & Libraries', skills.frameworks);
  appendSkillRow(skillsBody, 'Databases', skills.databases);
  appendSkillRow(skillsBody, 'Developer Tools', skills.tools);
  skillsSection.appendChild(skillsBody);
  container.appendChild(skillsSection);

  // Projects, Experience, Certifications, Achievements
  if (data.projectsRaw) {
    appendResumeSection(container, 'Technical Projects', primaryColor, data.projectsRaw, false);
  }
  if (data.experienceRaw) {
    appendResumeSection(container, 'Work Experience & Internships', primaryColor, data.experienceRaw, false);
  }
  if (data.certificationsRaw) {
    appendResumeSection(container, 'Certifications & Licenses', primaryColor, data.certificationsRaw, false);
  }
  if (data.achievementsRaw) {
    appendResumeSection(container, 'Honors & Extracurriculars', primaryColor, data.achievementsRaw, false);
  }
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

  // Render checklist safely using DOM APIs
  const checkContainer = document.getElementById('atsChecklistItems');
  if (checkContainer) {
    clearContainerChildren(checkContainer);
    checklist.forEach((c) => {
      const item = document.createElement('div');
      item.className = `checklist-item ${c.pass ? 'pass' : 'fail'}`;

      const iconSpan = document.createElement('span');
      iconSpan.textContent = c.pass ? '✅' : '❌';

      const textWrap = document.createElement('div');
      const titleEl = document.createElement('strong');
      titleEl.style.color = c.pass ? 'var(--text-main)' : 'var(--text-muted)';
      titleEl.textContent = c.title;

      const hintEl = document.createElement('div');
      hintEl.style.fontSize = '0.75rem';
      hintEl.style.color = 'var(--text-light)';
      hintEl.textContent = c.hint;

      textWrap.appendChild(titleEl);
      textWrap.appendChild(hintEl);
      item.appendChild(iconSpan);
      item.appendChild(textWrap);
      checkContainer.appendChild(item);
    });
  }

  return score;
}

function saveResumeData(data) {
  const atsScore = calculateAtsScore();
  setStoredData(STORAGE_KEYS.RESUME, {
    data,
    atsScore,
    template: currentTemplate,
    updatedAt: new Date().toISOString()
  });
}

function printResume() {
  window.print();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    renderResumeSheet,
    calculateAtsScore,
    getFormData,
    populateForm,
    loadSavedResume,
    saveResumeData
  };
}
