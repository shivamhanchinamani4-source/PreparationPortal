# Student Placement Preparation Portal

A full-stack web application designed to help engineering students prepare systematically for campus recruitment drives. It brings together aptitude practice, branch-specific technical assessments, live multi-language coding execution powered by self-hosted Judge0 CE, HR and technical interview archives, company preparation guides, an ATS-friendly resume builder, performance analytics, and a role-protected administrator console.

---

## 1. Project Introduction

The **Student Placement Preparation Portal** provides a centralized, structured platform for undergraduate engineering students to practice every stage of the campus placement process in one place. Rather than juggling separate websites for aptitude tests, core branch quizzes, coding sandboxes, interview Q&A, company patterns, and resume formatting, students can track their preparation end-to-end through a single authenticated portal.

---

## 2. Problem Statement

Engineering students preparing for campus placements face several practical challenges:
- Study resources for aptitude, core technical subjects, coding, interview preparation, and company patterns are scattered across disconnected platforms.
- Most static practice tools lack server-side scoring, persistent progress tracking, or branch-specific technical assessments for non-CS disciplines.
- Students often lack a safe, isolated environment to compile and evaluate coding solutions against hidden test cases alongside a single-page ATS resume builder.
- Placement coordinators and administrators lack a consolidated view of registered students and assessment activity.

---

## 3. Objectives

- Deliver a unified, responsive web portal covering all major stages of campus placement preparation.
- Provide secure student registration and login using bcrypt password hashing and JWT authentication.
- Offer a verified, server-scored **5,000-question Aptitude Bank** with timed exam and instant practice modes.
- Deliver **branch-specific Technical Assessments** across **13 engineering branches**.
- Enable **live code execution and automated grading** in C, C++, Java, and Python via a self-hosted **Judge0 CE** Docker sandbox.
- Provide a searchable **Interview Question Bank (491 questions)** with bookmarking and completion tracking persisted to MongoDB.
- Supply structured **Company Placement Guides** covering eligibility criteria, selection workflows, exam patterns, and high-yield topics.
- Offer an interactive **ATS Resume Builder** with live preview, template switching, checklist scoring, and PDF printing.
- Maintain a protected **Admin Management Console** for viewing platform metrics and registered student records.

---

## 4. Technologies Used

### Frontend
- **HTML5 & CSS3:** Semantic markup, CSS custom properties, Flexbox, CSS Grid, responsive media queries, inline SVG favicon, and print stylesheet for PDF resume export.
- **Vanilla JavaScript (ES6+):** Modular page controllers (`js/*.js`) with centralized API client (`js/api.js`) and environment-aware config (`js/config.js`).
- **HTML5 Canvas:** Zero-dependency trend chart rendering on the Progress Analytics page.
- **LocalStorage API:** Session token storage and client-side resume/cache support.

### Backend
- **Node.js & Express (`^5.3.0`):** RESTful API architecture with centralized error handling and strict CORS policy.
- **MongoDB & Mongoose (`^9.12.3`):** Persistent document database for users, question banks, test results, coding submissions, and interview progress.
- **Authentication & Security:** `jsonwebtoken` (`^9.0.3`), `bcryptjs` (`^3.0.3`), `express-rate-limit` (`^8.7.5`), role-based access control (`protect` / `requireAdmin`), and environment-based secret validation via `dotenv` (`^18.0.10`).

### Code Execution Engine
- **Judge0 CE (`v1.13.1`):** Self-hosted Docker Compose stack (`db` PostgreSQL 16.2, `redis` 7.2.4, `server`, `workers`) with custom cgroup v2 `isolate` support bound locally to `127.0.0.1:2358`.

---

## 5. Main Modules

| Module | Page | Description |
| --- | --- | --- |
| **Home Page** | `index.html` | Portal overview, live aptitude question counter, module cards, recruiter ribbon, and quick navigation. |
| **Student Auth** | `login.html`, `register.html` | Student registration (name, email, password, branch, semester, college) and JWT login with rate limiting. |
| **Student Dashboard** | `dashboard.html` | Readiness ring (weighted 30% Aptitude, 30% Coding, 20% Interview, 20% Resume), streak tracker, daily goals, profile editor, module summaries, and recent activity table. |
| **Aptitude Engine** | `aptitude.html` | **5,000 verified MCQs** across 5 categories (*Quantitative Aptitude*: 2,086; *Logical Reasoning*: 1,394; *Verbal Ability*: 1,160; *Analytical Ability*: 200; *Data Interpretation*: 160), 31 subtopics, 4 difficulty levels (1,250 each), timed/practice modes, question palette, and server-side evaluation. |
| **Technical Assessments** | `technical.html` | **130 branch-specific MCQs** across **13 engineering branches** (CSE, ISE, ECE, EEE, Mechanical, Civil, AI & ML, AI & DS, Chemical, Biotechnology, Automobile, Aerospace, Robotics & Automation) with subject/difficulty filtering, authoritative grading, and attempt history. |
| **Coding Practice** | `coding.html` | **8 curated algorithmic problems** with live multi-language editor (C, C++, Java, Python), sample test cases, hidden test evaluation via Judge0 CE, submission history, and core language MCQs tab. |
| **Interview Preparation** | `interview.html` | **491 interview questions** (*Technical Interview Questions*: 360; *Real-World Use Case Questions*: 100; *Classic Interview Archive*: 31) with search, filtering, bookmarking, and completed-state persistence. |
| **Company Guides** | `companies.html` | Recruiter preparation profiles (TCS, Infosys, Wipro, Accenture, Cognizant, Amazon, Capgemini, IBM, HCLTech, Tech Mahindra, Deloitte) with eligibility, process workflow, exam pattern tables, and HR topics. |
| **ATS Resume Builder** | `resume.html` | Interactive builder with 3 templates (*Modern Clean*, *Classic Corporate*, *Minimalist Tech*), live preview, real-time ATS score/checklist, sample CSE resume loader, and one-click PDF print (`window.print()`). |
| **Progress & Analytics** | `progress.html` | HTML5 Canvas accuracy trend chart, category/subject breakdowns, live API-backed Aptitude, Coding, Technical, and Interview analytics, JSON export, and historical log table. |
| **Admin Console** | `admin-login.html`, `admin-dashboard.html` | Protected management portal with role-guarded endpoints (`/api/admin/overview`, `/api/admin/students`, `/api/admin/students/:id`), searchable/paginated student directory, and student activity modal. |

---

## 6. System Requirements

- **Operating System:** Windows 10/11 (with WSL 2 for Docker Desktop), macOS, or Linux.
- **Node.js:** v18+ recommended (tested with Node.js `v25.9.0`).
- **Python:** Python 3.x (optional, for serving static frontend files locally or running data scripts).
- **Database:** MongoDB Community Server (local `127.0.0.1:27017`) or MongoDB Atlas cluster.
- **Docker Desktop (for Coding Execution):** Required to run the self-hosted Judge0 CE stack locally (WSL 2 engine enabled on Windows).
- **Browser:** Modern Chromium/Firefox/Edge/Safari browser.

---

## 7. Project Structure

```text
student placement/
├── index.html                  # Home page
├── login.html                  # Student login
├── register.html               # Student registration
├── dashboard.html              # Student dashboard & profile editor
├── aptitude.html               # 5,000-question aptitude test engine
├── technical.html              # Branch-specific technical assessment
├── coding.html                 # Live coding workspace (Judge0 CE) & MCQs
├── interview.html              # 491-question interview archive
├── companies.html              # Company placement guides
├── resume.html                 # ATS resume builder & live preview
├── progress.html               # Performance analytics & charts
├── admin-login.html            # Admin login
├── admin-dashboard.html        # Protected admin console
├── css/
│   └── style.css               # Master responsive stylesheet
├── js/                         # Frontend API client, config, and page modules
├── data/                       # Static/seed JSON & JS datasets
├── backend/
│   ├── server.js               # Express server entry point
│   ├── .env.example            # Environment variable template
│   ├── config/db.js            # MongoDB connection setup
│   ├── models/                 # Mongoose schemas
│   ├── controllers/            # Route business logic
│   ├── routes/                 # Express API routes
│   ├── middleware/             # JWT auth, RBAC, and rate limiters
│   ├── services/judge0Service.js # Judge0 CE API integration
│   └── utils/                  # Database seed scripts
├── docker/judge0/              # Self-hosted Judge0 CE v1.13.1 Docker Compose stack
├── README.md                   # Project documentation
└── SUBMISSION_REPORT.md        # College submission report & verification results
```

---

## 8. Installation Instructions

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables
Copy `backend/.env.example` to `backend/.env` and fill in your local values:
```bash
# Windows PowerShell
Copy-Item backend\.env.example backend\.env
```
Required variables in `backend/.env`:
- `PORT` (default `5000`)
- `NODE_ENV` (`development` for local runs)
- `MONGODB_URI` (local MongoDB URI or Atlas connection string)
- `JWT_SECRET` (strong random string, 32+ characters recommended)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` (used by `backend/utils/seedAdmin.js`)
- `JUDGE0_API_URL` (`http://127.0.0.1:2358` for local Docker Judge0)
- `JUDGE0_API_KEY` (matching `AUTHN_TOKEN` from `docker/judge0/judge0.conf`, if authentication is enabled)

> **Security Note:** Never commit `backend/.env` or `docker/judge0/judge0.conf` to version control. Both are ignored in `.gitignore`.

---

## 9. Database & Judge0 Setup

### MongoDB Setup & Seeding
1. Ensure MongoDB is running locally (or your MongoDB Atlas URI is configured in `backend/.env`).
2. Seed the question banks and initial admin account from inside the `backend/` folder:
```bash
cd backend
npm run seed:aptitude
npm run seed:technical
npm run seed:coding
node utils/seedInterview.js
node utils/seedAdmin.js
```

### Self-Hosted Judge0 CE Setup (Docker)
Detailed Windows/WSL 2 instructions are located in [`docker/judge0/README.md`](docker/judge0/README.md). Quick start:
1. Copy `docker/judge0/judge0.conf.example` to `docker/judge0/judge0.conf` and set strong random passwords for PostgreSQL, Redis, and `AUTHN_TOKEN`.
2. Set `JUDGE0_API_KEY` in `backend/.env` to match `AUTHN_TOKEN`.
3. Start the containers:
```bash
cd docker/judge0
docker compose up -d db redis
docker compose up -d server workers
```
4. Verify container health:
```bash
docker compose ps
```
5. To stop Judge0 while preserving database volumes:
```bash
docker compose down
```

---

## 10. How to Run Frontend and Backend

### Start the Backend API Server
From the project root:
```bash
cd backend
npm start
```
The API server starts on `http://localhost:5000`.
- Health check: `http://localhost:5000/api/health`

### Start the Frontend Static Server
Open a second terminal in the project root directory:
```bash
# Using Python
python -m http.server 8000 --bind 127.0.0.1
```
Or using Node.js:
```bash
npx serve -l 8000 .
```
Open `http://127.0.0.1:8000` (or `http://localhost:8000`) in your web browser.

---

## 11. Future Enhancements

- Expand the curated live coding problem bank beyond the initial 8 DSA problems and add starter templates for additional languages.
- Add mock full-length placement tests combining Aptitude, Technical, and Coding sections under a single timer.
- Support password reset / email verification workflows and OAuth sign-in.
- Add richer admin analytics charts (branch-wise averages, topic weak-area heatmaps, and CSV report export).
- Standardize company guide labels (`companies.html`) and expand branch-specific technical question banks.
- Add automated accessibility (ARIA/label) and end-to-end Playwright/Cypress CI checks.
