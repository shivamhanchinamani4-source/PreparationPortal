# PrepLaunch - Student Placement Preparation Portal

A complete, modern, professional, and accessible web-based placement preparation portal designed specifically for Computer Science & Engineering students preparing for campus recruitment drives.

---

## 🌟 Key Features & Modules

### 1. Home Page (`index.html`)
- Modern heroic banner with call-to-actions.
- Platform statistics counter (500+ Questions, 7 Core Subjects, 10 MNC Guides).
- Feature cards summarizing all portal capabilities.
- Recruiter logo ribbons and direct navigation shortcuts.

### 2. Student Authentication (`login.html` & `register.html`)
- Student registration capturing Name, College, Branch, Graduation Year, and Password.
- 1-Click Demo Login (`rahul@student.edu` / `password123`) for instant testing.
- LocalStorage-backed authentication and user session persistence.

### 3. Student Dashboard (`dashboard.html`)
- Personalized greeting and student college details.
- Real-time preparation metrics: Total Aptitude Attempted, Accuracy Rate, Coding Problems Solved, Interview Questions Reviewed, and Resume ATS Score.
- Overall Placement Readiness circular progress ring (weighted: 30% Aptitude, 30% Coding, 20% Interview, 20% Resume).
- Daily learning streak tracker with automatic daily resets.
- Interactive Today's Learning Goals checklist.
- Recent test activities log.

### 4. Aptitude Preparation – 500+ Questions (`aptitude.html`)
- **519 verified multiple-choice questions** across 5 categories and all required subtopics:
  - **Quantitative Aptitude (144 Questions):** Number System, Percentage, Profit & Loss, Simple & Compound Interest, Ratio & Proportion, Average, Time & Work, Time Speed Distance, Problems on Ages, Probability, Permutation & Combination, Mixtures & Allegations.
  - **Logical Reasoning (110 Questions):** Number Series, Alphabet Series, Coding & Decoding, Blood Relations, Direction Sense, Seating Arrangements, Puzzles, Syllogisms, Analogy, Classification.
  - **Verbal Ability (105 Questions):** Grammar, Vocabulary, Synonyms & Antonyms, Sentence Correction, Reading Comprehension, Fill in the Blanks, Error Detection.
  - **Data Interpretation (80 Questions):** Tables, Bar Graphs, Pie Charts, Line Graphs, Caselets.
  - **Analytical Ability (80 Questions):** Logical Sequences, Data Sufficiency, Statement & Conclusion, Statement & Assumption.
- Every question contains 4 options, correct answer, detailed mathematical/logical explanation, category, topic, and difficulty (Easy, Medium, Hard).
- **Test Engine Capabilities:**
  - Subject, topic, difficulty filters and live keyword search.
  - Timed Exam Mode (configurable countdown timer) or Instant Practice Mode.
  - Color-coded Question Palette: Answered (Green), Marked for Review (Amber), Current Active (Blue), Unvisited (Gray).
  - Clear choice, mark for review, previous and next navigation.
  - Automated scoring, accuracy percentage calculation, and comprehensive answer review with explanations.
  - Retake test option.

### 5. Coding Preparation – Subject-Wise Bank (`coding.html`)
- Dedicated subject sections:
  1. **C Programming:** Basics & Data Types, Operators, Conditionals, Loops, Arrays, Strings, Functions, Pointers, Structures, Recursion.
  2. **C++ & OOP:** Classes & Objects, Constructors, Inheritance, Polymorphism, Encapsulation, Abstraction, Function Overloading, STL.
  3. **Java:** Java Basics, OOP, Inheritance, Interfaces, Exception Handling, Collections, Multithreading, Strings, JDBC.
  4. **Python:** Python Basics, Variables, Lists/Tuples, Dicts/Sets, Functions, OOP, File Handling, Exception Handling, Modules.
  5. **DBMS:** Database Fundamentals, Keys, ER Model, Normalization (1NF to BCNF), SQL, Transactions, ACID Properties, Indexing, Joins.
  6. **Additional CSE Subjects:** Data Structures, Algorithms, Operating Systems, Computer Networks, Software Engineering.
  7. **SQL Practice:** SELECT, WHERE, GROUP BY, ORDER BY, Joins, Subqueries, Aggregate Functions, Constraints.
- Each subject features both MCQs with instant feedback and Coding Challenges with sample inputs, outputs, optimal approaches, and full solution code.

### 6. Interview Preparation (`interview.html`)
- HR Interview Questions with sample answers structured using the STAR method.
- Technical Interview Questions across C, C++, Java, Python, DBMS & SQL, OS & Networks, and DSA.
- Interactive accordion view, live keyword search, "Mark as Reviewed" progress tracking, and Bookmark functionality.

### 7. Company Information (`companies.html`)
- Comprehensive guides for the Top 10 Recruiters:
  1. TCS (Tata Consultancy Services)
  2. Infosys
  3. Wipro
  4. Accenture
  5. Cognizant
  6. Capgemini
  7. IBM
  8. HCLTech
  9. Tech Mahindra
  10. Deloitte
- For each company: Overview, Eligibility Criteria (CGPA, backlogs, education gaps), Selection Process Workflow, Assessment Exam Pattern Table, High-Yield Technical Topics, HR Questions, and official recruitment disclaimer notes.

### 8. Resume Preparation & ATS Checker (`resume.html`)
- Multi-section resume builder: Personal details, Education, Technical skills, Projects, Experience, Certifications, Achievements.
- Live real-time preview sheet.
- 3 template styles: Modern Clean, Classic Corporate, Minimalist Tech.
- Real-time dynamic ATS Readiness Score calculator (0-100) with pass/fail checklist items.
- 1-Click "Load Sample CSE Resume" button.
- One-click PDF printing (`window.print()`).

### 9. Progress Tracking & Performance Analytics (`progress.html`)
- Overall statistics cards: Questions attempted, Accuracy rate, Solved coding challenges, Total tests taken.
- Zero-dependency HTML5 Canvas line/bar chart displaying accuracy trends over tests.
- Category-wise aptitude accuracy progress bars.
- Coding domain proficiency breakdown.
- Full Historical Test Log with date, score, accuracy, and record deletion.
- Progress export (JSON backup download) and full progress reset options.

---

## 📁 Project Structure

```
student placement/
│
├── index.html                  # Portal Home Page
├── login.html                  # Student Login
├── register.html               # Student Registration
├── dashboard.html              # Student Dashboard & Command Center
├── aptitude.html               # 500+ Question Aptitude Test Engine
├── coding.html                 # Subject-wise Coding Bank & Challenges
├── interview.html              # HR & Technical Interview Q&A
├── companies.html              # Top 10 MNC Placement Guides
├── resume.html                 # ATS Resume Builder & Live Preview
├── progress.html               # Performance Analytics & Canvas Charts
│
├── css/
│   └── style.css               # Unified modern, responsive stylesheet
│
├── js/
│   ├── main.js                 # Global session state, navigation, streak & toasts
│   ├── auth.js                 # Registration & Login handlers
│   ├── dashboard.js            # Dashboard stats & daily goals
│   ├── aptitude.js             # Test engine, timer, palette & results
│   ├── coding.js               # Coding subject switcher & problem viewer
│   ├── interview.js            # Accordion, search & bookmarking
│   ├── companies.js            # Company guides and exam pattern renderer
│   ├── resume.js               # Live resume builder & ATS scoring algorithm
│   └── progress.js             # Performance analytics & HTML5 canvas trend charts
│
├── data/
│   ├── aptitude/               # 519 Aptitude Questions
│   │   ├── quantitative.js     # Quantitative Aptitude (144 questions)
│   │   ├── logical.js          # Logical Reasoning (110 questions)
│   │   ├── verbal.js           # Verbal Ability (105 questions)
│   │   ├── di.js               # Data Interpretation (80 questions)
│   │   ├── analytical.js       # Analytical Ability (80 questions)
│   │   ├── index.js            # Master question bank aggregator
│   │   └── all_questions.json  # Raw JSON question bank export
│   │
│   ├── coding/                 # Subject-wise Coding Data
│   │   ├── c_programming.js    # C Language MCQs & Challenges
│   │   ├── cpp.js              # C++ & OOP MCQs & Challenges
│   │   ├── java.js             # Java MCQs & Challenges
│   │   ├── python.js           # Python MCQs & Challenges
│   │   ├── dbms.js             # DBMS MCQs & Queries
│   │   ├── cse_subjects.js     # OS, CN, DSA, SE Questions
│   │   ├── sql_practice.js     # SQL MCQs & Query Challenges
│   │   └── index.js            # Master coding subjects loader
│   │
│   ├── interview/
│   │   ├── interview_data.js   # HR & Technical Interview Questions
│   │   └── interview_data.json # Raw JSON interview data
│   │
│   └── companies/
│       ├── companies_data.js   # Top 10 Recruiters Data
│       └── companies_data.json # Raw JSON company data
│
└── scripts/                    # Generation and validation scripts
    ├── generate_aptitude.py
    ├── generate_coding.py
    └── generate_interview_companies.py
```

---

## 💻 Technologies Used

- **HTML5:** Semantic, accessible layout.
- **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, media queries, print stylesheet.
- **JavaScript (ES6+):** Pure vanilla JavaScript without external dependencies.
- **HTML5 Canvas:** Custom charts for accuracy and score trend visualization without heavy chart libraries.
- **LocalStorage API:** Full frontend data persistence for registered users, sessions, progress, daily goals, learning streaks, test history, and resumes.
- **JSON & Data Scripts:** Structured question banks compatible with standard browser execution via double-click or local server.

---

## 🚀 How to Run the Website

1. **Option 1 (Direct Double-Click):**
   Simply open `index.html` in any web browser (Google Chrome, Microsoft Edge, Firefox, Safari). All question files and scripts are designed to work without needing a web server.

2. **Option 2 (Local Development Server):**
   If you have Python installed:
   ```bash
   python -m http.server 8000
   ```
   Or using Node.js:
   ```bash
   npx serve .
   ```
   Then navigate to `http://localhost:8000` in your browser.

3. **Instant Testing Credentials:**
   Click the **"⚡ 1-Click Demo Account"** button on `login.html` to log in as:
   - **Email:** `rahul@student.edu`
   - **Password:** `password123`
