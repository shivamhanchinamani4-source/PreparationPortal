/**
 * Technical Interview Questions — Software Engineering (30) & HTML, CSS and JavaScript (30) = 60 Questions
 * Each subject: 20 Direct Technical + 10 Use-Case-Based Technical Questions
 */

const makeDirect = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Technical Interview Questions',
  category,
  topic,
  questionType: 'direct',
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

const makeTechUseCase = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  scenario,
  problemStatement,
  question,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Technical Interview Questions',
  category,
  topic,
  questionType: 'use_case',
  difficulty,
  title,
  question,
  scenario,
  problemStatement,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

module.exports = [
  // =========================================================================
  // SUBJECT 11: SOFTWARE ENGINEERING — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-SE-001',
    'Software Engineering',
    'SDLC Models',
    'Easy',
    'Waterfall vs Agile vs Spiral SDLC Models',
    'Compare Waterfall, Agile (Scrum), and Spiral models—when does Waterfall still make sense over Agile?',
    'Waterfall follows fixed steps in strict order: requirements, design, build, test, and deploy. It still makes sense when requirements are completely fixed upfront and mistakes are dangerous or costly, such as medical devices or airplane software. Agile breaks work into small working parts delivered every one or two weeks so the team can gather feedback and adapt easily, which fits modern web and mobile apps where user needs evolve. The Spiral model repeats development cycles with extra focus on checking and reducing risks early, making it useful for large high-risk projects.',
    'A college startup building a placement portal works well with two-week Agile sprints to improve features based on student feedback, while hospital heart-monitor software follows strict step-by-step Waterfall checks.',
    [
      'Waterfall fits fixed-requirement projects where safety and strict rules come first.',
      'Agile delivers small working updates in short cycles so teams can respond to feedback quickly.',
      'Spiral focuses heavily on early risk analysis and prototypes across repeated rounds.'
    ],
    ['SDLC Models', 'Agile vs Waterfall', 'Spiral Model']
  ),
  makeDirect(
    'TECH-SE-002',
    'Software Engineering',
    'Agile & Scrum',
    'Easy',
    'Scrum Roles, Ceremonies & Story Points vs Hours',
    'Explain Scrum roles (Product Owner, Scrum Master, Developers), the four sprint events, and why teams estimate in Story Points instead of raw hours.',
    'In Scrum, the Product Owner decides what to build and prioritizes the task list, the Scrum Master guides the process and removes blockers without acting like a boss, and Developers build and test the working software. Each sprint has four main meetings: Sprint Planning to pick goals, a short Daily Standup to share progress and blockers, a Sprint Review to demo finished work to stakeholders, and a Sprint Retrospective where the team improves how it works together. Teams estimate tasks using Story Points instead of hours because points measure relative difficulty and uncertainty. A senior and a fresher take different hours for the same task, yet its complexity stays the same.',
    'A software team running two-week sprints tracks tasks on a board, demos new features at Friday Review, and agrees on one workflow improvement in the Retrospective.',
    [
      'Sprint Review demos the product to stakeholders; Retrospective improves how the team works.',
      'The Scrum Master removes blockers and coaches the team rather than assigning blame.',
      'Story Points measure relative effort and complexity, not exact hours per person.'
    ],
    ['Scrum Ceremonies', 'Story Points', 'Retrospective vs Review']
  ),
  makeDirect(
    'TECH-SE-003',
    'Software Engineering',
    'Requirements Engineering',
    'Easy',
    'Functional vs Non-Functional Requirements (NFRs)',
    'Differentiate Functional vs Non-Functional Requirements with three concrete examples from a placement portal.',
    'Functional requirements describe what a system should do, such as letting students log in, take an aptitude test, or download a resume. Non-functional requirements describe how well the system should perform those tasks. For a placement portal, three good examples are speed, such as keeping API replies under 200 milliseconds; security, such as hashing passwords and locking admin pages to admins only; and scalability, such as supporting 4,000 students starting a test together. Even if every feature works, missing non-functional requirements can still cause a website to crash or leak data on exam day.',
    'On a college exam portal, submitting answers and seeing your score are functional features, while handling 2,000 students clicking Submit at the exact same second without crashing is a non-functional requirement.',
    [
      'Functional requirements define what features do; non-functional ones define quality and limits.',
      'Always write measurable non-functional targets, such as response under 200 ms instead of simply fast.',
      'Performance, security, uptime, and mobile usability are key non-functional requirements.'
    ],
    ['Functional vs NFR', 'SLAs', 'Software Requirements']
  ),
  makeDirect(
    'TECH-SE-004',
    'Software Engineering',
    'Software Testing Levels',
    'Easy',
    'Unit vs Integration vs System vs Regression vs UAT Testing',
    'Contrast Unit, Integration, System, Regression, and User Acceptance Testing (UAT).',
    'Unit tests check a single small function or class in isolation using fake data so bugs are caught quickly. Integration tests verify that connected parts work properly together, such as an API route calling authentication middleware and talking to a test database. System testing checks the entire finished application end to end. Regression testing re-runs older tests after any code change to make sure new updates did not break existing features. Finally, User Acceptance Testing, or UAT, checks real-world user flows against business expectations right before launch.',
    'Before releasing a new feature on a college portal, developers unit-test the score calculator, integration-test saving scores to the database, re-run regression tests on login, and let students try real flows in UAT.',
    [
      'Unit tests are fast and check tiny pieces alone; integration tests check how parts connect.',
      'Regression tests confirm new edits did not accidentally break features that worked before.',
      'UAT validates that the finished app actually satisfies real users before going live.'
    ],
    ['Testing Levels', 'Regression Testing', 'UAT']
  ),
  makeDirect(
    'TECH-SE-005',
    'Software Engineering',
    'Testing Techniques',
    'Easy',
    'Black-Box vs White-Box Testing, Equivalence Partitioning & BVA',
    'Compare Black-Box vs White-Box Testing, and explain Equivalence Partitioning + Boundary Value Analysis (BVA).',
    'White-box testing looks directly inside the source code to make sure every branch, loop, and if-else path gets executed. Black-box testing treats the program like a closed box, checking only inputs and expected outputs against the requirements without reading internal code. Equivalence Partitioning groups inputs into valid and invalid ranges so you pick one representative value from each group instead of testing everything. Boundary Value Analysis checks the exact edges where off-by-one bugs usually hide, such as testing -1, 0, 1, 99, 100, and 101 for a marks field accepting 0 to 100.',
    'When testing an online quiz form that accepts marks from 0 to 100, checking 50 covers the normal valid group, while checking -1, 0, 100, and 101 catches boundary mistakes immediately.',
    [
      'White-box tests internal code paths; black-box tests external behavior from requirements.',
      'Equivalence Partitioning avoids repeating dozens of similar inputs by sampling each group.',
      'Boundary Value Analysis focuses on edge limits where off-by-one bugs happen most often.'
    ],
    ['Black-Box vs White-Box', 'Boundary Value Analysis', 'Equivalence Partitioning']
  ),
  makeDirect(
    'TECH-SE-006',
    'Software Engineering',
    'Test Doubles',
    'Medium',
    'Mocks vs Stubs vs Fakes vs Spies in Unit Testing',
    'Clarify the difference between Dummy, Stub, Fake, Mock, and Spy test doubles when isolating external dependencies.',
    'Test doubles replace slow or external parts like databases and email servers during unit tests. A dummy is just an unused placeholder passed to satisfy a function parameter. A stub returns fixed pre-set answers so your test can check how the code reacts. A fake has simple working logic meant only for testing, like storing users in a memory map instead of a real database. A spy wraps real calls to record how many times a function ran and with what inputs, while a mock verifies strict expectations and fails the test if expected calls do not happen.',
    'When testing a food order function without charging real money, a stub can always reply Payment Approved, a fake can save orders in a temporary list, and a spy can confirm the confirmation email was sent once.',
    [
      'Stubs return canned answers; fakes provide lightweight working substitutes like in-memory stores.',
      'Spies record how functions were called; mocks strictly enforce expected interactions.',
      'Prefer simple stubs and fakes so small internal code cleanups do not break fragile tests.'
    ],
    ['Mocks vs Stubs vs Fakes', 'Test Doubles', 'Isolated Testing']
  ),
  makeDirect(
    'TECH-SE-007',
    'Software Engineering',
    'Verification & Validation',
    'Easy',
    'Verification vs Validation (Boehm Definition) & Quality Assurance vs QC',
    'Distinguish Verification vs Validation and QA vs QC cleanly in Software Engineering.',
    'Verification asks whether we are building the product right by checking specs, code reviews, design rules, and unit tests without necessarily running the full app with users. Validation asks whether we are building the right product by running the real software with users to confirm it actually solves their problem. Similarly, Quality Assurance, or QA, focuses on improving the development process upfront to prevent mistakes, such as using checklists and automated checks. Quality Control, or QC, focuses on inspecting and testing the finished software to find bugs before release.',
    'Passing every grammar and code rule on an attendance app is verification, while teachers testing it in class and confirming it saves them time is validation.',
    [
      'Verification checks building the product right; validation checks building the right product.',
      'QA prevents defects by improving the process; QC finds defects by testing the output.',
      'Catching flaws early in reviews is much cheaper than fixing them after users find them.'
    ],
    ['Verification vs Validation', 'QA vs QC', 'Defect Prevention']
  ),
  makeDirect(
    'TECH-SE-008',
    'Software Engineering',
    'Version Control & Branching',
    'Easy',
    'Git Merge vs Rebase, Trunk-Based Development vs GitFlow',
    'Compare `git merge` vs `git rebase` (Golden Rule of Rebasing) and contrast GitFlow vs Trunk-Based Development.',
    'Git merge combines two branches by keeping a visible merge commit and preserves exact history, making it completely safe for shared branches. Git rebase replays your local commits on top of the latest main branch to keep history in a clean straight line, but the golden rule is never rebase a branch that teammates already share because it rewrites commit IDs and causes messy conflicts. For team workflows, GitFlow keeps long-running branches for development and releases, which fits scheduled versioned software like desktop apps. Trunk-Based Development merges small short-lived pull requests into main daily, often behind feature flags, making continuous web deployments much smoother.',
    'On a student group project, using rebase to clean up your personal branch before opening a pull request keeps history tidy, while merging into main safely preserves everyone else work.',
    [
      'Merge keeps full branch history safely; rebase creates a cleaner straight line for personal branches.',
      'Never rebase or force-push a shared branch like main that other teammates pull from.',
      'Trunk-Based Development uses tiny frequent pull requests to avoid giant merge conflicts.'
    ],
    ['Git Merge vs Rebase', 'Trunk-Based Dev', 'Feature Flags']
  ),
  makeDirect(
    'TECH-SE-009',
    'Software Engineering',
    'CI/CD & Deployment Strategies',
    'Medium',
    'CI vs CD, Blue-Green vs Canary vs Rolling Deployments',
    'Differentiate Continuous Integration, Delivery, and Deployment, and compare Blue-Green, Rolling, and Canary release strategies.',
    'Continuous Integration automatically builds and tests code every time developers merge changes. Continuous Delivery keeps the app ready to release with one manual click, while Continuous Deployment ships every passing change straight to users automatically. For releasing safely without downtime, Rolling updates replace old servers with new ones a few at a time. Blue-Green keeps a second full copy of the app running the new version and switches all traffic over at once for instant rollback. Canary sends a tiny slice of users like 1 to 5 percent to the new version first, expanding to everyone only if error rates stay healthy.',
    'When YouTube or a shopping app tests a small checkout update on just 2 percent of users first before rolling it to everyone, that is a canary deployment.',
    [
      'CI automates builds and tests; Continuous Delivery awaits approval; Continuous Deployment auto-releases.',
      'Blue-Green gives instant switching and rollback, though it temporarily uses double server capacity.',
      'Canary limits risk by exposing a new release to only a small fraction of users first.'
    ],
    ['CI/CD', 'Canary vs Blue-Green', 'Zero-Downtime Deployment']
  ),
  makeDirect(
    'TECH-SE-010',
    'Software Engineering',
    'Architecture Styles',
    'Medium',
    'Modular Monolith vs Microservices Architecture',
    'Why should small-to-medium teams usually build a well-structured Modular Monolith BEFORE splitting into Microservices?',
    'Microservices let very large organizations scale and deploy separate teams independently, but they add heavy complexity like network delays, distributed bugs, harder transactions, and extra server management. A modular monolith keeps the entire backend in one deployable app while organizing code into clean, separate modules such as auth, coding, and interviews with clear boundaries. Because everything runs together with fast in-memory calls and one database, small-to-medium teams move much faster and debug issues easily. Later, if one heavy part genuinely needs independent scaling, the clean module boundary makes it straightforward to pull out into its own service.',
    'A college placement portal runs cleanly as one well-organized backend plus one separate sandbox service for running student code, avoiding unnecessary complexity across ten tiny servers.',
    [
      'A modular monolith keeps clean internal boundaries inside one easy-to-deploy application.',
      'Start with a modular monolith first and split out microservices only when scale or team size demands it.',
      'Splitting code into separate services while sharing one tightly coupled database creates the worst of both worlds.'
    ],
    ['Modular Monolith', 'Microservices Tradeoffs', 'Conway Law']
  ),
  makeDirect(
    'TECH-SE-011',
    'Software Engineering',
    'Code Quality & Metrics',
    'Easy',
    'Cyclomatic Complexity & Why Deep Nesting Hurts Maintainability',
    'What is **Cyclomatic Complexity**, and what practical refactoring patterns lower it cleanly?',
    'Cyclomatic complexity counts the number of independent paths through a function, starting at 1 and adding 1 for each decision point like if, else if, loop, or switch case. A high score, generally above 10 or 15, means the code is deeply nested, hard to read, and needs many tests to cover every branch safely. You can lower complexity easily using early return guard clauses to exit invalid cases upfront, replacing long switch chains with simple lookup maps, and breaking big functions into smaller clearly named helpers.',
    'Instead of nesting four if statements inside each other when checking a login form, returning an error immediately if the email is empty or password is short makes the function flat and easy to read.',
    [
      'Cyclomatic complexity measures how many branching paths exist inside a function.',
      'High complexity makes code harder to understand, review, and test thoroughly.',
      'Early returns, lookup maps, and small helper functions flatten deep nesting quickly.'
    ],
    ['Cyclomatic Complexity', 'Guard Clauses', 'Clean Refactoring']
  ),
  makeDirect(
    'TECH-SE-012',
    'Software Engineering',
    'Design Principles',
    'Easy',
    'DRY vs KISS vs YAGNI',
    'Explain DRY, KISS, and YAGNI—and how can over-applying DRY blindly actually harm a codebase?',
    'KISS stands for Keep It Simple, Stupid, reminding developers to pick straightforward solutions over clever complicated ones. YAGNI stands for You Aren’t Gonna Need It, warning not to build extra features for imaginary future needs before you actually need them. DRY stands for Don’t Repeat Yourself, meaning important business rules should live in one place. However, forcing DRY too early on two pieces of code that only look similar by accident creates a messy shared helper full of confusing flags. In those cases, a little simple duplication is easier to maintain than the wrong abstraction.',
    'Imagine combining a Student Signup form and an Admin Settings form into one giant helper with six true-false flags; keeping two small separate forms is far simpler to change later.',
    [
      'KISS favors simplicity; YAGNI avoids building speculative features before they are needed.',
      'DRY removes duplicated business logic, not accidental look-alike code that changes differently.',
      'Follow the Rule of Three: wait until logic genuinely repeats three times before abstracting it.'
    ],
    ['DRY vs Wrong Abstraction', 'KISS', 'YAGNI']
  ),
  makeDirect(
    'TECH-SE-013',
    'Software Engineering',
    'Observability & Monitoring',
    'Medium',
    'Three Pillars of Observability: Logs vs Metrics vs Distributed Traces',
    'How do Logs, Metrics, and Traces complement each other when operating production software?',
    'Logs, metrics, and traces work together to help engineers understand what is happening in a live system. Metrics are numbers tracked over time, like error rate, CPU usage, or response time, and they quickly alert you that something is wrong. Logs are timestamped messages recording specific events and errors, telling you what went wrong on a particular request. Distributed traces follow a single request as it travels across the frontend, API, and database, showing you exactly where the time was spent or where the failure happened.',
    'When a shopping app checkout slows down, a metric alert says response time jumped, a trace shows the delay happened inside the payment step, and a log reveals the exact timeout error.',
    [
      'Metrics tell you that a problem exists; logs explain what happened; traces show where time was spent.',
      'Write structured JSON logs with a request ID, and never log passwords or tokens.',
      'Track p95 and p99 response times because simple averages hide slow experiences for real users.'
    ],
    ['Observability', 'Logs Metrics Traces', 'p95 / p99 Latency']
  ),
  makeDirect(
    'TECH-SE-014',
    'Software Engineering',
    'Availability & Reliability Math',
    'Medium',
    'SLA vs SLO vs SLI & What "Four Nines (99.99%)" Uptime Actually Permits',
    'Define SLI, SLO, and SLA cleanly, and calculate downtime allowed per year for 99.9% vs 99.99% availability.',
    'An SLI, or Service Level Indicator, is the real metric you measure, such as the percentage of requests that succeed quickly. An SLO, or Service Level Objective, is your team internal goal for that metric, like 99.9 percent success each month. An SLA, or Service Level Agreement, is the formal promise or contract given to customers with penalties if broken, usually set slightly looser than the internal SLO for safety. In terms of downtime, 99.9 percent uptime allows about 8.76 hours of downtime per year, while 99.99 percent uptime allows only about 52.6 minutes per year.',
    'Think of promising a delivery within 45 minutes (SLA), aiming internally for 30 minutes (SLO), and tracking the actual average delivery time (SLI).',
    [
      'SLI is the measurement, SLO is the internal target, and SLA is the external customer contract.',
      'Always keep your internal SLO stricter than your public SLA so you fix issues before breaking promises.',
      '99.9 percent allows about 8.76 hours down per year; 99.99 percent allows roughly 52.6 minutes.'
    ],
    ['SLI SLO SLA', 'Error Budgets', 'Availability Math']
  ),
  makeDirect(
    'TECH-SE-015',
    'Software Engineering',
    'API Security & Hygiene',
    'Easy',
    'OWASP Top 10 Essentials for Placement Web Portals',
    'Name the top 4–5 security vulnerabilities relevant to web apps (`Broken Access Control`, `Injection`, `Auth`, `SSRF/XSS`) and how engineers guard each.',
    'The biggest web security risks start with Broken Access Control, such as a student accessing another student results or admin routes, prevented by checking roles and ownership strictly on the server. Next is Injection, like SQL or NoSQL injection, prevented by parameterized queries and strict input validation. Weak authentication and exposed secrets are prevented by hashing passwords with bcrypt, using HTTPS, keeping secret keys out of code, and rate-limiting logins. Finally, Cross-Site Scripting is prevented by escaping user text before rendering HTML, and Cross-Site Request Forgery is prevented using SameSite cookies and CSRF tokens.',
    'Hiding an Admin button in the website menu does not secure it; the backend must still return 403 Forbidden if a student sends a direct request to the admin API.',
    [
      'Always enforce user permissions and data ownership on the server, never just by hiding UI buttons.',
      'Validate input types and use parameterized queries to block SQL and NoSQL injection.',
      'Hash passwords properly, escape untrusted text in HTML, and keep secret keys out of Git.'
    ],
    ['OWASP Top 10', 'Broken Access Control', 'NoSQL Injection']
  ),
  makeDirect(
    'TECH-SE-016',
    'Software Engineering',
    'Maintainability & Refactoring',
    'Easy',
    'Code Smells & Safe Refactoring With Characterization Tests',
    'Name 5 common Code Smells and describe the safest workflow to refactor legacy untested code.',
    'Code smells are signs that code may be hard to maintain even if it currently works. Five common ones are very long functions, giant do-everything classes, duplicated logic, unexplained magic numbers like 86400 instead of named constants, and deeply nested if-else blocks. The safest way to clean up old untested code is to never mix bug fixes or new features into the same commit as cleanup. First write simple tests that lock down how the code currently behaves, then make small cleanup steps one by one while keeping all tests passing.',
    'It is like remodeling a working kitchen without turning off power: check that everything works before moving cabinets, make small changes one step at a time, and keep testing as you go.',
    [
      'Common code smells include long functions, duplicated code, magic numbers, and deep nesting.',
      'Write behavior-locking tests before cleaning up legacy untested code.',
      'Keep structural refactoring in separate commits from new features or behavior changes.'
    ],
    ['Code Smells', 'Safe Refactoring', 'Characterization Tests']
  ),
  makeDirect(
    'TECH-SE-017',
    'Software Engineering',
    'Architecture Decision Records',
    'Easy',
    'ADRs (Architecture Decision Records) & Practical Documentation',
    'Why do modern teams prefer lightweight 1-page ADRs over 50-page upfront Word docs that instantly go stale?',
    'Long upfront design documents quickly become outdated because real software changes as teams learn more. An Architecture Decision Record, or ADR, is a short one-page note stored right inside the code repository whenever an important choice is made. It records just four simple things: the context, the options considered, the final decision, and the tradeoffs. When a new developer joins months later, they can immediately understand why a tool or design was chosen without digging through old chat messages.',
    'A team saves a quick one-page note explaining why they picked MongoDB over PostgreSQL for their interview question bank, so future students understand the reason immediately.',
    [
      'ADRs capture context, options, decision, and tradeoffs in one short page next to the code.',
      'They stay useful because they are small, versioned in Git, and reviewed with pull requests.',
      'When a decision changes later, add a new ADR rather than deleting the old record.'
    ],
    ['ADRs', 'Technical Documentation', 'Design Rationale']
  ),
  makeDirect(
    'TECH-SE-018',
    'Software Engineering',
    'Domain & Data Contracts',
    'Medium',
    'Semantic Versioning (SemVer) & Backward-Compatible Contracts',
    'Explain Semantic Versioning (`MAJOR.MINOR.PATCH`) and how libraries/APIs preserve compatibility.',
    'Semantic Versioning uses three numbers written as MAJOR.MINOR.PATCH, such as 2.4.1. You increase PATCH for small bug fixes that do not change how anything works. You increase MINOR when adding new features that stay backward-compatible with older users. You increase MAJOR only when making breaking changes that require callers to update their code. In Node.js projects, committing the lockfile ensures every teammate and server installs the exact same tested dependency versions.',
    'Adding an optional filter parameter to an API is a minor change because old pages still work fine, while renaming a required login field is a major breaking change.',
    [
      'PATCH is for bug fixes, MINOR for backward-compatible features, and MAJOR for breaking changes.',
      'Always commit package-lock.json so every machine gets identical builds.',
      'Warn users with deprecation notes before removing old API fields in a major version.'
    ],
    ['Semantic Versioning', 'Backward Compatibility', 'Lockfiles']
  ),
  makeDirect(
    'TECH-SE-019',
    'Software Engineering',
    'Project Risk & Quality Gates',
    'Easy',
    'Feature Flags (Feature Toggles) & Decoupling Deployment From Release',
    'How do Feature Flags let teams merge unfinished features safely onto `main` without exposing half-built UI to users?',
    'A feature flag is a simple on-or-off switch checked at runtime around a new piece of code. It separates deployment, which means putting code onto live servers, from release, which means turning the feature on for users. Teams can merge unfinished work safely with the switch turned off, then turn it on for testers or a small group of students first. If anything breaks in production, flipping the switch off disables the feature in under a second without rebuilding or redeploying the app.',
    'Instagram and college portals can turn a new exam theme on for just one test class first, and turn it straight back off if any layout glitch shows up.',
    [
      'Feature flags separate deploying code from turning features on for real users.',
      'If a new feature fails live, flipping the flag off acts as a fast kill switch.',
      'Remove old temporary flags once a feature is rolled out to 100 percent of users.'
    ],
    ['Feature Flags', 'Release vs Deploy', 'Instant Kill-Switch']
  ),
  makeDirect(
    'TECH-SE-020',
    'Software Engineering',
    'Incident & Reliability Practice',
    'Medium',
    'Load Testing vs Stress Testing vs Soak (Endurance) Testing',
    'Differentiate Load Testing, Stress Testing, Spike Testing, and Soak Testing before launching an exam portal.',
    'Load testing checks how a system behaves under expected normal and peak traffic, such as 4,000 students taking an exam smoothly. Stress testing pushes traffic far above normal limits to find where the system breaks and make sure it fails safely without corrupting data. Spike testing simulates a sudden jump in traffic, like thousands of students clicking Start at 10 AM sharp. Soak testing runs steady realistic traffic for many hours straight to uncover slow problems like memory leaks or disks filling up.',
    'A quick two-minute load test might pass easily before a campus exam, while a 12-hour soak test catches a slow memory leak that would otherwise crash the server halfway through a full day of drives.',
    [
      'Load tests check expected traffic; stress tests push past limits to see how things break.',
      'Spike tests check sudden bursts, like everyone opening results or an exam at the exact same second.',
      'Soak tests run for hours to catch slow memory leaks and resource buildup.'
    ],
    ['Load vs Stress vs Soak Test', 'Spike Testing', 'Capacity Planning']
  ),

  // SOFTWARE ENGINEERING — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-SE-021',
    'Software Engineering',
    'Feature Rollout & Kill Switch',
    'Medium',
    'De-Risking a Major UI Overhaul Using Canary Releases & Feature Flags',
    'You rebuilt the Resume Builder PDF export from scratch right before Friday launch, and there is no way to test every possible resume format across all browsers in time.',
    'Launch the new PDF generator safely with an instant way to turn it off if bugs appear.',
    'How do you roll out a risky new Resume PDF generator to real users gradually while guaranteeing a 1-second rollback if edge-case bugs appear?',
    'Checks whether you keep the old working version as a fallback behind a feature flag, roll out to small percentages first, and watch error metrics.',
    [
      'Keep the older stable PDF export working behind a simple runtime feature flag instead of deleting it on launch day.',
      'Turn on the new generator only for internal testers and a small group of users first, such as 5 percent.',
      'Watch browser error reports, server errors, and user feedback closely while slowly expanding to 25 percent and then 100 percent.',
      'If a bug appears, flip the feature flag off immediately to switch everyone back to the old version without redeploying.'
    ],
    'Deleting the old working PDF exporter on launch day leaves no backup if a rare resume layout breaks. Instead, I keep the old engine alongside the new one behind a feature flag and enable the new version gradually—testers first, then 5 percent of users, then 25 percent, and finally everyone. Watching error rates during rollout lets us spot edge cases early, and if anything goes wrong, turning the flag off restores the old working exporter in one second without redeploying.',
    'Apps like LinkedIn and Google Docs release new editor features to a small percentage of users first so any unexpected formatting bug affects only a tiny group.',
    [
      'Keep the proven fallback intact behind a feature flag during risky launches.',
      'Expand gradually from testers to small user percentages before reaching 100 percent.',
      'Clean up the old code and temporary flag once the new version runs smoothly for everyone.'
    ],
    ['Progressive Delivery', 'Feature Flags', 'Canary Rollout']
  ),
  makeTechUseCase(
    'TECH-SE-022',
    'Software Engineering',
    'Zero-Downtime Breaking Migration',
    'Hard',
    'Migrating Existing `localStorage` Student Bookmarks Into MongoDB Without Losing Guest Data',
    'Previously, student interview bookmarks were saved only inside each browser localStorage. Now the upgraded portal stores them in MongoDB, and existing students must keep all saved bookmarks.',
    'Move local bookmarks to the server without deleting bookmarks already saved from another device.',
    'Students already have interview bookmarks and completed IDs saved in browser `localStorage`. How do you migrate them cleanly to MongoDB without wiping existing data or overwriting newer server state?',
    'Checks whether you merge local and server lists without duplicates instead of overwriting blindly, keep old IDs working, and preserve offline guest support.',
    [
      'Do not overwrite the server list directly with browser data, because the student may have already saved newer bookmarks on their phone.',
      'Use a safe merge endpoint that combines the server list and local list together with no duplicates, so running it twice is completely harmless.',
      'Keep original question IDs unchanged so older saved bookmarks still point to the right questions.',
      'Keep updating localStorage as a mirror so guest users without login continue working smoothly.'
    ],
    'If we blindly replaced the database list with browser localStorage, a student could lose bookmarks saved earlier on another phone or laptop. Instead, I keep the old question IDs valid and run a one-time safe merge when the student logs in, combining both local and server bookmarks into one duplicate-free union. Because merging the same two sets twice gives the exact same result, retries never cause harm. Keeping localStorage mirrored also ensures guest browsing keeps working unchanged.',
    'When you sign into a notes app or VS Code on a laptop that already has offline edits, it merges your local items with your cloud account instead of wiping either side.',
    [
      'Merge local and server bookmarks as a duplicate-free union instead of overwriting blindly.',
      'Preserve old IDs so previously saved items never turn into broken links.',
      'Make migration idempotent so running it more than once causes zero side effects.'
    ],
    ['Data Migration', 'Idempotent Sync', 'Backward Compatibility']
  ),
  makeTechUseCase(
    'TECH-SE-023',
    'Software Engineering',
    'Breaking Circular & Flaky Test Suite',
    'Medium',
    'Fixing "Flaky" CI Integration Tests That Pass Alone Yet Fail Randomly Together',
    'Every test file passes when run by itself, yet running the whole test suite together causes random failures because tests share the same database and real clock.',
    'Make automated tests reliable and produce the same result regardless of run order.',
    'Why do automated integration tests sometimes pass individually yet fail intermittently when the whole suite runs, and how do you fix flaky tests permanently?',
    'Checks whether you spot shared database data, parallel collisions, and real timers/network calls, and isolate every test cleanly.',
    [
      'Identify the common causes: shared database records left behind by earlier tests, parallel workers colliding on the same user email, and flaky real clocks or external APIs.',
      'Give each test its own isolated test database or unique temporary record IDs, and delete only the data that specific test created.',
      'Use fake timers for countdown tests and stub external services like Judge0 so internet delays never fail tests.'
    ],
    'Tests that pass alone but fail together almost always share state, such as two tests creating the same email address or wiping a table another test expects. I fix this permanently by isolating each test with unique temporary records or separate in-memory test databases and cleaning up only the records each test created. Replacing real timers with fake clocks and stubbing external HTTP services ensures every test passes reliably in any order.',
    'Just like two students trying to edit the same whiteboard math problem at once, shared test data causes confusing mix-ups until each test gets its own clean sheet.',
    [
      'Tests must never rely on running in a specific order to pass.',
      'Isolate database data per test and clean up only records created by that test.',
      'Mock external networks and timers so slow Wi-Fi never breaks your test suite.'
    ],
    ['Flaky Tests', 'Test Isolation', 'Deterministic CI']
  ),
  makeTechUseCase(
    'TECH-SE-024',
    'Software Engineering',
    'Preventing Security Regressions in PRs',
    'Medium',
    'Automating Checks So Missing `requireAdmin` Auth Middleware Can Never Slip Into Production',
    'After adding several new admin endpoints quickly, QA discovers one route forgot the admin-check middleware, letting regular student logins access it.',
    'Make authorization safe by default instead of relying on memory during code reviews.',
    'How can you architect Express routes and automated tests so an accidental unprotected admin route gets caught automatically before merge?',
    'Checks whether you attach auth middleware once at the router level for all admin routes and add an automated test verifying 401 and 403 replies.',
    [
      'Apply login and admin-check middleware once at the top of the admin router so every new route added inside it is protected automatically.',
      'Add an automated integration test checking every private and admin endpoint: no token must return 401, and a student token must return 403.',
      'Keep the list of public routes small and explicit, such as health checks and login.'
    ],
    'Copying login and admin checks onto every single route by hand guarantees someone will forget one eventually. The safer design is mounting the login and admin middleware once at the top of the admin router so every new route inherits protection automatically. Pairing that secure-by-default setup with an automated test that verifies missing tokens get 401 and student tokens get 403 catches any mistake immediately before code is merged.',
    'Instead of remembering to put a separate lock on every classroom desk, putting one card-reader lock at the main lab door protects everything inside automatically.',
    [
      'Protect entire admin routers at the mount level instead of repeating checks line by line.',
      'Deny access by default and explicitly list only the few routes meant to be public.',
      'Run automated 401 and 403 access tests on every pull request.'
    ],
    ['Secure by Default', 'Middleware Guardrails', 'Auth Matrix Testing']
  ),
  makeTechUseCase(
    'TECH-SE-025',
    'Software Engineering',
    'Taming Massive Pull Requests',
    'Easy',
    'Shipping a Large Multi-Week Feature Safely via Small Incremental Pull Requests',
    'A developer works alone for three weeks and opens one giant 4,500-line pull request mixing database models, question datasets, and a full UI redesign.',
    'Split large features into small, clear, easy-to-review slices.',
    'Why do 4,000-line Pull Requests allow hidden bugs into production, and how do you structure large upgrades cleanly instead?',
    'Checks whether you explain reviewer fatigue and break work into small phased pull requests of around 200 to 400 lines.',
    [
      'Point out that huge pull requests overwhelm reviewers, who tend to skim quickly and approve without noticing subtle bugs.',
      'Break big features into clear steps: first database models and APIs with tests, next data seeding checks, and finally the frontend UI changes.',
      'Keep each step small, tested, and merged early behind a feature flag or inactive tab so teammates avoid massive merge conflicts.'
    ],
    'A 4,500-line pull request is too big for anyone to read carefully, so bugs slip through and merge conflicts become painful. Instead, I split big features into small phased pull requests of around 200 to 400 lines—first the backend schema and APIs with tests, then data validation, and finally the UI integration. Each piece stays easy to review, keeps the main branch working, and helps the whole team move faster without blocking each other.',
    'Teachers catch far more mistakes when grading one short chapter at a time instead of receiving an entire 400-page project binder the night before submission.',
    [
      'Large pull requests cause reviewer fatigue and hide real bugs in giant diffs.',
      'Separate data files from application logic so reviewers can focus on the code.',
      'Keep the main branch working and tested after every small merged step.'
    ],
    ['Small PRs', 'Incremental Delivery', 'Code Review Quality']
  ),
  makeTechUseCase(
    'TECH-SE-026',
    'Software Engineering',
    'Third-Party Dependency Security & Supply Chain',
    'Medium',
    'Discovering a Critical Zero-Day Vulnerability Inside a Nested npm/pip Dependency (`npm audit`)',
    'Security scanning flags a critical vulnerability inside a nested helper package pulled in by an older PDF library in your project.',
    'Check real exposure calmly and patch safely without breaking the app.',
    'When `npm audit` or GitHub Dependabot reports a Critical vulnerability in a transitive dependency, how do you triage and fix it systematically?',
    'Checks whether you check if the package actually runs in production versus dev tools, update safely without blindly running --force, and test afterward.',
    [
      'Check which library pulls in the package using npm ls and see whether it runs on live production requests or only inside local dev and test tools.',
      'Try updating the direct parent library or running a safe non-breaking fix while reading the release notes.',
      'Avoid blindly running npm audit fix --force because it can silently install breaking major upgrades and crash the build.',
      'If no official patch exists yet and production is exposed, apply a targeted override or swap out the unmaintained package, then run all tests.'
    ],
    'Not every critical security warning is actually reachable in production—a bug inside a local testing tool is very different from one inside a live web route. First I trace where the package comes from with npm ls to see if live traffic uses it. Next I update the direct parent package or lockfile safely while avoiding blind --force upgrades that break major versions. If needed, I apply a targeted override or replace the abandoned library, then run the full test suite before deploying.',
    'It is like seeing a recall notice on a car part: you first check if your exact car model uses that part before replacing it and test-driving safely.',
    [
      'Check whether the vulnerable package actually runs in production or only in local dev tools.',
      'Never run npm audit fix --force blindly because it can silently break major versions.',
      'Keep dependencies minimal so your app has a smaller security surface.'
    ],
    ['Supply Chain Security', 'npm audit Triage', 'Dependabot']
  ),
  makeTechUseCase(
    'TECH-SE-027',
    'Software Engineering',
    'Technical Feasibility Spikes',
    'Easy',
    'Evaluating Unfamiliar Architecture Requirements Without Wasting a Whole Sprint',
    'Your project guide asks the team to integrate automated PDF resume parsing or live code execution, and nobody has used those tools before.',
    'Test unfamiliar tools quickly before committing full sprint deadlines.',
    'How does an Agile team avoid getting stuck halfway through a sprint on unfamiliar technical integrations like OCR/PDF parsing or Judge0 sandboxing?',
    'Checks whether you run a short time-boxed spike prototype to learn real limits, costs, and failure modes before estimating full work.',
    [
      'Write down the exact unknown questions you need answered, such as free-tier rate limits, setup keys, or error handling.',
      'Run a short time-boxed prototype—such as four hours to one day—strictly to test the integration hands-on.',
      'Keep the messy experiment code on a throwaway branch so it never leaks straight into the main project.',
      'Share what you learned back with the team so real sprint estimates and backup fallbacks are accurate.'
    ],
    'Promising a full deadline on a tool nobody has tried leads straight to missed sprints. Instead, I run a short time-boxed spike—say half a day—with one clear goal, like executing one sample Python snippet through Judge0 and checking what happens if keys are missing. I keep that quick test code throwaway so it stays out of main, then bring real facts about limits, setup, and safe fallbacks back to planning so the team can estimate accurately.',
    'Before booking a group trip using a new train app, you test whether your college card works on one sample step instead of waiting until the morning of travel.',
    [
      'Give every technical spike a strict time limit and one clear question to answer.',
      'Keep prototype spike code throwaway and write clean tested code for the real feature.',
      'Plan a safe fallback in case an external tool is down or unconfigured.'
    ],
    ['Agile Spike', 'Risk Reduction', 'Timeboxing']
  ),
  makeTechUseCase(
    'TECH-SE-028',
    'Software Engineering',
    'Legacy System Strangler Fig Migration',
    'Medium',
    'Migrating a Legacy Static JSON/localStorage Page to a Database-Backed REST API Without Downtime',
    'An interview page currently reads 32 static questions from a local file with localStorage bookmarks, and you need to upgrade it to serve 460 database questions with zero downtime.',
    'Upgrade step by step using the Strangler Fig pattern so existing features keep working throughout.',
    'How do you migrate an active frontend feature cleanly from static JSON files to a paginated backend database API without breaking existing functionality mid-way?',
    'Checks whether you build the new database API alongside the old working page first, verify it, and switch the UI over smoothly with fallback support.',
    [
      'Leave the old working static page untouched while building and testing the new database model, seed script, and API endpoints.',
      'Include the original 32 question IDs inside the database too so existing bookmarks never break.',
      'Update the frontend progressively to fetch paginated pages from the API and merge existing browser bookmarks safely.',
      'Run end-to-end tests confirming both old saved items and all new questions work side by side before cleaning up.'
    ],
    'Big-bang rewrites often break working apps right when you need them. Using the Strangler Fig pattern, I build the new database schema, seed data, and backend APIs first while leaving the existing static page completely untouched. Once the APIs pass checks—including preserving the original 32 question IDs—I update the frontend to load paginated questions from the server and merge saved localStorage bookmarks safely, keeping smooth fallback support if offline.',
    'It is like building a new highway bridge right beside an old working bridge: traffic keeps driving safely on the old one until the new one is tested and ready to open.',
    [
      'Keep the working old version live until the new API passes full verification.',
      'Preserve old item IDs so existing student bookmarks keep matching cleanly.',
      'Separating backend verification from UI switchover makes bugs much easier to spot.'
    ],
    ['Strangler Fig Pattern', 'Incremental Migration', 'Zero Downtime']
  ),
  makeTechUseCase(
    'TECH-SE-029',
    'Software Engineering',
    'API Error Contracts & Consistency',
    'Easy',
    'Standardizing Chaotic Error Payloads Across a Multi-Developer REST API',
    'Frontend developers complain that different API routes return completely different error formats, and crashes occasionally send ugly raw HTML stack traces.',
    'Enforce one simple, predictable JSON error shape across the entire backend.',
    'Why do inconsistent API error shapes break frontend error UIs, and how do you enforce a uniform error contract across an entire backend?',
    'Checks whether you define a shared JSON error format, use a small error helper class, and catch everything in one central Express error handler.',
    [
      'Agree on one standard JSON error shape across all routes, such as success false, a clear user-safe message, and a short error code.',
      'Create a small reusable AppError class so route handlers pass clean status codes and messages instead of copying formatting logic everywhere.',
      'Place one central four-argument error handler at the bottom of the Express app to format validation errors, login errors, and unexpected crashes uniformly without leaking stack traces.'
    ],
    'When every endpoint invents its own error format, the frontend ends up cluttered with fragile checks and may accidentally show ugly raw server crashes to students. By creating a small AppError helper and one central Express error-handling middleware at the end of the app, every route automatically returns the same clean JSON shape—for example success false, message, and code. It also converts bad ID errors into clean 400 replies and hides internal stack traces in production.',
    'Just like standardized traffic signs let drivers react instantly in any city, a single consistent error format lets every page show clean, helpful messages to users.',
    [
      'Use one consistent JSON error structure across every route in your backend.',
      'An Express error middleware must keep all four arguments (err, req, res, next) to work.',
      'Send safe friendly messages to users on 500 errors and log private details only on the server.'
    ],
    ['Uniform Error Contract', 'Express Error Middleware', 'RFC 9457']
  ),
  makeTechUseCase(
    'TECH-SE-030',
    'Software Engineering',
    'Preventing Silent Performance Regressions',
    'Medium',
    'Keeping Web Portal Bundle Sizes & API Latencies Fast as Features Grow',
    'After six months of adding new charts, guides, and huge question banks, a portal that used to load in 0.6 seconds now takes 5 seconds on student phones.',
    'Set simple automated limits so page speed stays fast as features grow.',
    'How do engineering teams prevent slow "death by a thousand cuts" bundle bloat and creeping API latency over months of releases?',
    'Checks whether you paginate big datasets on the server, lazy-load heavy scripts, and enforce bundle-size and latency checks in CI.',
    [
      'Stop bundling huge datasets of thousands of questions straight into frontend JavaScript files; paginate them from the backend API in small pages instead.',
      'Set a clear page-size budget and run automated checks like Lighthouse CI on pull requests to alert when JavaScript grows too heavy.',
      'Lazy-load heavy optional tools like PDF exporters or chart libraries only when a student actually opens that page.',
      'Monitor slow API response times regularly and add database indexes before big placement drives.'
    ],
    'Websites rarely slow down overnight; they bloat gradually one big file or unindexed database query at a time. Setting performance budgets stops that drift early. Large datasets should always load in small paginated slices from the API rather than inside static browser scripts, heavy optional tools should load only on demand, and automated checks in CI should warn whenever bundle sizes or p95 API times grow past target.',
    'Checking a backpack weight before every trip keeps it easy to carry, instead of waiting until it is so heavy you can barely walk up the stairs.',
    [
      'Serve thousands of records using backend pagination, never as giant static JS files.',
      'Test page loads on slower mobile connections, not just fast office Wi-Fi.',
      'Lazy-load heavy optional libraries only when the user actually clicks into that feature.'
    ],
    ['Performance Budgets', 'Lazy Loading', 'Lighthouse CI']
  ),

  // =========================================================================
  // SUBJECT 12: HTML, CSS AND JAVASCRIPT — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-WEB-001',
    'HTML, CSS and JavaScript',
    'Semantic HTML & Accessibility',
    'Easy',
    'Semantic HTML5 Tags & Web Accessibility (a11y)',
    'Why should you use `<nav>`, `<main>`, `<header>`, `<article>`, and `<button>` instead of wrapping everything in clickable `<div>` elements?',
    'Semantic HTML tags tell browsers, search engines, and screen readers what each section of the page actually means. Screen readers let visually impaired users jump straight to the navigation menu or main content instead of listening to endless generic boxes. A native button element also automatically supports Tab focus, Enter and Space clicks, and disabled states for keyboard users. A clickable div misses all of that unless you rebuild those behaviors by hand.',
    'On a college portal, using a real button for Submit Quiz lets students press Tab and Enter from the keyboard to submit smoothly, even if their mouse stops working.',
    [
      'Use button for actions and anchor links for moving to another page—never a clickable div.',
      'Always connect every form label to its matching input so screen readers announce it clearly.',
      'Add helpful alt text to meaningful images and leave alt empty on purely decorative icons.'
    ],
    ['Semantic HTML5', 'Accessibility (a11y)', 'Keyboard Navigation']
  ),
  makeDirect(
    'TECH-WEB-002',
    'HTML, CSS and JavaScript',
    'CSS Box Model & Sizing',
    'Easy',
    'CSS Box Model & Why `box-sizing: border-box` Prevents Overflow',
    'Explain the four layers of the CSS Box Model and why nearly every modern stylesheet starts with `* { box-sizing: border-box; }`.',
    'Every HTML element is drawn as four nested layers from inside out: Content, Padding, Border, and Margin. Padding adds space inside the border, while margin adds outer space separating the element from neighbors. With the default content-box setting, adding padding or a border increases an element total width beyond 100 percent, which causes cards to overflow and break grids. Setting box-sizing: border-box tells the browser to fit padding and border inside the declared width so layouts stay exact and predictable.',
    'Think of a picture frame where box-sizing: border-box keeps the total frame width fixed at 10 inches even if you make the inner mat padding thicker.',
    [
      'The four box layers are Content, Padding, Border, and Margin.',
      'border-box includes padding and border inside width, but never outer margin.',
      'Vertical margins collapse between normal stacked block elements, not inside Flex or Grid.'
    ],
    ['CSS Box Model', 'border-box', 'Margin Collapsing']
  ),
  makeDirect(
    'TECH-WEB-003',
    'HTML, CSS and JavaScript',
    'Modern CSS Layout',
    'Easy',
    'CSS Flexbox vs CSS Grid — When to Use Each',
    'How do Flexbox and CSS Grid differ fundamentally, and when should you combine both on the same page?',
    'Flexbox is a one-dimensional layout tool best for arranging items along a single row or a single column, such as navigation bars, button rows, or centering a box vertically. CSS Grid is a two-dimensional layout tool that controls both rows and columns at the same time, making it ideal for full dashboard layouts and responsive card grids. On real pages, developers usually combine both: CSS Grid creates the overall card matrix, while Flexbox aligns the title, badge, and buttons neatly inside each card.',
    'On a shopping or course website, CSS Grid places cards neatly in three rows and four columns, while Flexbox lines up the price and Add to Cart button inside each individual card.',
    [
      'Use Flexbox for one-direction rows or columns; use Grid for two-dimensional row-and-column layouts.',
      'The gap property works cleanly in both Flexbox and Grid without margin hacks.',
      'Add min-width: 0 on Flex or Grid items when long unbroken text or code blocks push columns too wide.'
    ],
    ['Flexbox vs CSS Grid', 'Responsive Layout', 'min-width: 0']
  ),
  makeDirect(
    'TECH-WEB-004',
    'HTML, CSS and JavaScript',
    'CSS Cascade & Specificity',
    'Easy',
    'CSS Specificity Hierarchy, Positioning (`relative/absolute/fixed/sticky`) & Stacking Contexts',
    'Explain how CSS resolves conflicting selectors via Specificity, and contrast `relative`, `absolute`, `fixed`, and `sticky` positioning.',
    'When two CSS rules target the same element, specificity decides which wins, ranked highest to lowest as inline styles, ID selectors, class or attribute selectors, and plain tag names. For positioning, relative keeps an element in normal page flow while allowing small offsets and acting as an anchor for children. Absolute removes the element from normal flow and places it relative to its nearest positioned ancestor. Fixed locks an element to the browser window even while scrolling, and sticky scrolls normally until hitting a limit like top: 0, where it sticks inside its container.',
    'A navbar that stays glued to the top of your screen uses sticky or fixed positioning, while a tiny red notification dot in the corner of a bell icon uses absolute positioning inside a relative wrapper.',
    [
      'Specificity order from strongest to weakest: inline style, ID, class/attribute, then element tag.',
      'z-index only works on positioned elements or direct Flex and Grid children.',
      'Avoid overusing !important; keep selectors flat and class-based instead.'
    ],
    ['CSS Specificity', 'Positioning', 'Stacking Contexts']
  ),
  makeDirect(
    'TECH-WEB-005',
    'HTML, CSS and JavaScript',
    'JavaScript Fundamentals',
    'Easy',
    'var vs let vs const, Hoisting & Temporal Dead Zone (TDZ)',
    'Contrast `var`, `let`, and `const` in JavaScript, and explain Hoisting alongside the Temporal Dead Zone.',
    'var is older and function-scoped, meaning it leaks out of if and for blocks, allows redeclaration, and hoists with an initial value of undefined. let and const are block-scoped inside curly braces and forbid accidental redeclaration in the same scope. Hoisting means JavaScript registers variable declarations before running code, yet let and const sit in a Temporal Dead Zone until their actual line runs, throwing an error if used too early. const also prevents reassigning the variable itself, though properties inside a const object or array can still be modified.',
    'In a classic loop with setTimeout, using var prints the final number repeatedly because all callbacks share one variable, while using let gives each loop step its own separate copy.',
    [
      'Use const by default, let only when reassignment is needed, and avoid var in modern code.',
      'The Temporal Dead Zone stops you from accessing let or const before their declaration line.',
      'const locks the variable reference, not the internal items inside an array or object.'
    ],
    ['var let const', 'Hoisting', 'Temporal Dead Zone']
  ),
  makeDirect(
    'TECH-WEB-006',
    'HTML, CSS and JavaScript',
    'Scope & Closures',
    'Medium',
    'Closures, Lexical Scope & Practical Use Cases in JavaScript',
    'What is a JavaScript Closure, how does it retain private variables cleanly, and give two real frontend examples?',
    'A closure is created whenever an inner function remembers and keeps access to variables from its outer function even after the outer function has finished running. Because nothing outside can touch those remembered variables directly, closures let JavaScript create private state safely. Two common frontend uses are building a debounce timer that remembers its previous timeout across keystrokes, and creating counter or configuration helpers that keep internal values hidden.',
    'A search box debounce helper uses a closure to remember the active typing timer between every letter you press, canceling the old timer and starting a fresh one automatically.',
    [
      'Closures keep a live link to outer variables even after the outer function has returned.',
      'They are commonly used for private data, debouncing, throttling, and event callbacks.',
      'Release large unneeded objects from long-lived closures so memory can be freed.'
    ],
    ['Closures', 'Lexical Scope', 'Debounce']
  ),
  makeDirect(
    'TECH-WEB-007',
    'HTML, CSS and JavaScript',
    'Execution Model & Event Loop',
    'Hard',
    'JavaScript Event Loop: Call Stack, Web APIs, Microtask Queue vs Macrotask Queue',
    'Explain how single-threaded JavaScript runs asynchronous `setTimeout` and `Promise.then` without blocking, and exact priority order between Microtasks and Tasks!',
    'JavaScript executes normal code on one single call stack, while slow jobs like timers, clicks, and network calls wait outside in browser Web APIs. When those jobs finish, Promise callbacks and async-await continuations go into the high-priority microtask queue, while setTimeout and click handlers go into the macrotask queue. Whenever the call stack becomes empty, the event loop runs every single task in the microtask queue first before picking even one macrotask or repainting the screen. That is why a resolved Promise always logs before a setTimeout with zero milliseconds.',
    'Think of a waiter clearing urgent VIP notes (microtasks) on the counter completely before moving on to the next regular table ticket (macrotasks).',
    [
      'Promise callbacks run in the microtask queue and always beat setTimeout in the macrotask queue.',
      'The event loop empties the entire microtask queue before running the next macrotask.',
      'Infinite microtask loops will freeze clicks and screen updates completely.'
    ],
    ['JS Event Loop', 'Microtask vs Macrotask', 'Non-Blocking UI']
  ),
  makeDirect(
    'TECH-WEB-008',
    'HTML, CSS and JavaScript',
    'The `this` Binding Rules',
    'Medium',
    'How `this` Works in JavaScript: Default, Implicit, Explicit (`call/apply/bind`), `new`, and Arrow Functions',
    'Predict how `this` binds across standalone calls, object methods, `.bind()`, and Arrow Functions—why did extracting `const fn = obj.greet; fn()` lose `this`?',
    'In normal JavaScript functions, the value of this depends on how the function is called, not where it is written. Calling a method as obj.greet sets this to obj, while saving the function separately and calling fn by itself drops the object before the dot, so this becomes undefined in strict mode. You can control this explicitly with call, apply, or bind, or create a fresh instance using new. Arrow functions behave differently because they do not create their own this; instead, they permanently inherit this from the surrounding code.',
    'Inside a class timer callback, using an arrow function keeps this pointing to your quiz object so updating the score works instead of losing the object reference.',
    [
      'For regular functions, this depends on how the function is called at runtime.',
      'call and apply invoke immediately with a chosen this; bind returns a new locked function.',
      'Arrow functions inherit this from their surrounding scope and cannot be used with new.'
    ],
    ['this Binding', 'call apply bind', 'Arrow Functions']
  ),
  makeDirect(
    'TECH-WEB-009',
    'HTML, CSS and JavaScript',
    'DOM Events & Optimization',
    'Easy',
    'Event Bubbling, Capturing & Event Delegation Pattern',
    'Explain Event Capturing vs Bubbling in the DOM, and how Event Delegation boosts performance cleanly on 500 interactive question cards.',
    'When you click a button on a web page, the event first travels down from the document to the button in the capturing phase, hits the target, and then bubbles back upward through its parent elements. Event delegation takes advantage of bubbling by attaching one single click listener onto a parent container instead of 500 separate listeners on 500 question cards. Inside that one listener, you check e.target.closest to find which button was clicked. That saves memory and works automatically for new cards added later.',
    'Instead of putting a separate security guard at every single desk in a library, one guard watches the whole room and responds whenever a student raises their hand.',
    [
      'Events travel down during capturing and bubble back up through parents by default.',
      'Use e.target.closest instead of bare e.target so clicking an icon inside a button still matches.',
      'Event delegation saves memory and handles dynamically added rows automatically.'
    ],
    ['Event Bubbling', 'Event Delegation', 'closest()']
  ),
  makeDirect(
    'TECH-WEB-010',
    'HTML, CSS and JavaScript',
    'Modern Asynchronous JS',
    'Medium',
    'Promises, `async/await` & `Promise.all` vs `Promise.allSettled` vs `Promise.race`',
    'Compare `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`, and spot why sequential `await` inside a loop slows dashboards down.',
    'Awaiting fetch calls one by one inside a loop forces each request to wait for the previous one to finish, making dashboards slow. Running them together with Promise.all finishes as fast as the slowest call, though it fails right away if even one request rejects. Promise.allSettled waits for every call to finish and tells you which succeeded and which failed, which is great for independent widgets. Promise.race settles with whichever call finishes first, win or fail, while Promise.any waits for the first success.',
    'On a student dashboard loading profile info, test history, and notifications, Promise.allSettled loads all three in parallel so a hiccup in notifications still shows your profile and scores.',
    [
      'Use Promise.all or Promise.allSettled to run independent requests in parallel instead of serially.',
      'Promise.all fails fast on the first rejection; allSettled returns every individual result.',
      'Always wrap await calls in try-catch-finally so errors are handled and spinners stop properly.'
    ],
    ['Promise Combinators', 'all vs allSettled', 'Async Parallelism']
  ),
  makeDirect(
    'TECH-WEB-011',
    'HTML, CSS and JavaScript',
    'Web Storage & State',
    'Easy',
    'localStorage vs sessionStorage vs Cookies & JSON Parsing Safety',
    'Compare `localStorage`, `sessionStorage`, and HTTP Cookies across storage limits, lifetimes, tab sharing, and server transmission.',
    'localStorage holds roughly 5 to 10 MB of string data, stays saved even after closing the browser, and is shared across tabs of the same site, but it is never sent automatically to the server. sessionStorage works the same way except it is isolated to one single tab and clears when that tab closes. Cookies are tiny, around 4 KB, and browsers send them automatically with matching HTTP requests. Cookies also support HttpOnly, Secure, and SameSite flags, making them much safer for login sessions than localStorage.',
    'A multi-step resume draft can stay safely in localStorage while you come back tomorrow, whereas your login session token belongs in a protected HttpOnly cookie.',
    [
      'localStorage persists across browser restarts; sessionStorage clears when its tab closes.',
      'Cookies are limited to about 4 KB and get sent automatically with HTTP requests.',
      'Always wrap JSON.parse on storage values in try-catch so corrupted data cannot crash your page.'
    ],
    ['localStorage vs sessionStorage', 'Cookies Security', 'Cross-Tab Sync']
  ),
  makeDirect(
    'TECH-WEB-012',
    'HTML, CSS and JavaScript',
    'Browser Rendering Pipeline',
    'Medium',
    'Critical Rendering Path, Layout Thrashing (Reflow) vs Repaint & Compositing',
    'What steps turn HTML/CSS into pixels on screen, and why does animating `top`/`left`/`width` stutter compared to CSS `transform` & `opacity`?',
    'To draw a web page, the browser builds the DOM from HTML and the CSSOM from CSS, combines them into a Render Tree, calculates element positions and sizes during Layout or Reflow, colors the pixels during Paint, and layers them together during Composite. Changing properties like width, top, or left forces the browser to recalculate layout and repaint repeatedly, causing stutter. Mixing DOM writes and size reads inside a loop causes layout thrashing. Animating only transform and opacity skips Layout and Paint completely and runs smoothly on the GPU.',
    'Sliding a menu drawer sideways with CSS transform feels buttery smooth on a budget phone, whereas animating its left margin makes the animation look jerky.',
    [
      'Layout recalculates sizes and positions; Paint fills pixels; Composite merges layers on the GPU.',
      'Animate transform and opacity for smooth 60 fps animations instead of top, left, or width.',
      'Batch DOM reads before writes and insert lists in one chunk to avoid repeated reflows.'
    ],
    ['Reflow vs Repaint', 'Layout Thrashing', 'GPU Compositing', 'defer vs async']
  ),
  makeDirect(
    'TECH-WEB-013',
    'HTML, CSS and JavaScript',
    'JavaScript Object Prototypes',
    'Medium',
    'Prototypal Inheritance & Why ES6 `class` Is Syntactic Sugar',
    'How does JavaScript Prototype Chain lookup (`[[Prototype]]`) work under the hood behind modern ES6 `class` syntax?',
    'JavaScript uses prototypal inheritance, meaning every object has an internal link to another prototype object. When you access a property or method that does not exist directly on the object, JavaScript walks up the prototype chain until it finds it or reaches null. Modern ES6 class, extends, and super keywords make code look like Java or C++, but under the hood they still use this exact same prototype chain. Putting methods on the prototype lets all instances share one copy of each method instead of duplicating functions.',
    'When you call map on any array like [1, 2, 3], JavaScript finds the map function once on the shared Array prototype instead of attaching a fresh copy onto every array in memory.',
    [
      'Property lookups check the object itself first and then walk upward along its prototype chain.',
      'ES6 class syntax is cleaner writing over JavaScript underlying prototypes.',
      'Never modify built-in prototypes like Object or Array directly because it can break other code.'
    ],
    ['Prototypes', 'Prototype Chain', 'ES6 Class Internals']
  ),
  makeDirect(
    'TECH-WEB-014',
    'HTML, CSS and JavaScript',
    'Responsive Design Principles',
    'Easy',
    'Mobile-First Media Queries, `rem` vs `em` vs `%` & Viewport Tag',
    'Explain `<meta name="viewport">`, compare `px`, `%`, `em`, `rem`, and `vw/vh`, and contrast Mobile-First (`min-width`) vs Desktop-First CSS.',
    'The viewport meta tag tells phones to match the screen real width instead of shrinking a wide desktop page down to tiny text. px gives fixed sizes, percent sizes relative to the parent container, em scales relative to the current element font size, rem scales consistently from the root html font size, and vw or vh match percentages of the screen width or height. Mobile-first CSS starts with simple stacked styles for small phones and adds wider column layouts upward using min-width media queries.',
    'Writing base styles for a 375px phone screen and expanding into a three-column dashboard above 768px makes a portal clean and readable on both phones and laptops.',
    [
      'Without the viewport meta tag, mobile browsers zoom out to fake a wide desktop screen.',
      'Prefer rem for consistent spacing and font sizing because em can multiply unexpectedly when nested.',
      'Always test both narrow mobile screens and wide desktop screens for unwanted sideways scrolling.'
    ],
    ['Responsive CSS', 'rem vs em', 'Mobile-First Media Queries']
  ),
  makeDirect(
    'TECH-WEB-015',
    'HTML, CSS and JavaScript',
    'Script Loading Attributes',
    'Easy',
    '`<script>` vs `<script async>` vs `<script defer>` & ES Modules',
    'How do normal `<script>`, `<script async>`, and `<script defer>` differ regarding HTML parsing block and execution order?',
    'A plain script tag in the head pauses HTML parsing while the file downloads and runs, delaying what users see first. Adding async downloads the script in parallel without blocking, yet pauses HTML parsing as soon as it finishes and runs scripts in whichever order they download. Adding defer also downloads in parallel without blocking parsing, but waits until the whole HTML finishes and runs every deferred script in strict page order. ES Modules behave like defer automatically and also give each file its own private scope.',
    'Loading a helper script api.js before aptitude.js with defer ensures both download fast in parallel while api.js always runs first.',
    [
      'Plain script tags pause HTML rendering until download and execution finish.',
      'async runs as soon as ready in unpredictable order—use only for independent scripts like analytics.',
      'defer downloads in parallel and runs in exact document order right after HTML finishes parsing.'
    ],
    ['defer vs async', 'Critical Rendering Path', 'ES Modules']
  ),
  makeDirect(
    'TECH-WEB-016',
    'HTML, CSS and JavaScript',
    'Fetch API Pitfall',
    'Easy',
    'Why `fetch()` Does NOT Reject on HTTP 404/500 & How to Handle It Properly',
    'Explain the classic `fetch()` error-handling trap (`404` and `500` resolve cleanly into `.then()`!) and how to build a clean reusable API wrapper.',
    'A common beginner surprise is that browser fetch only rejects its promise on real network failures, like losing Wi-Fi or aborting the request. HTTP error responses like 404 Not Found, 401 Unauthorized, or 500 Server Error still succeed and enter the then block with res.ok set to false. That is why every fetch helper must check if (!res.ok), safely read any error message from the response body, and throw an Error manually so your catch block handles it properly.',
    'If a student enters the wrong password and the server returns 401, fetch still treats the call as resolved unless your wrapper checks res.ok and displays the login error message.',
    [
      'fetch rejects only on network loss or aborted requests, not on HTTP 404 or 500 replies.',
      'Always check if (!res.ok) and throw a clear error inside your shared API helper.',
      'Use AbortController with fetch to cancel slow outdated requests or enforce timeouts.'
    ],
    ['Fetch API Trap', 'res.ok Check', 'AbortController']
  ),
  makeDirect(
    'TECH-WEB-017',
    'HTML, CSS and JavaScript',
    'Equality & Coercion',
    'Easy',
    '`==` vs `===`, Type Coercion & `NaN` / `typeof null` Quirks in JavaScript',
    'Why should JavaScript strictly favor `===` over `==`, and explain quirks like `typeof null === "object"` and `NaN === NaN === false`!',
    'Double equals performs automatic type conversion, which causes surprising matches like 0 equaling an empty string or false equaling the text 0. Triple equals checks both the exact value and the data type without converting anything, making code much safer and easier to predict. Two famous JavaScript quirks are that typeof null returns object because of an old 1995 bug, so check null directly with === null, and NaN is never equal to itself, so test for it using Number.isNaN.',
    'In a quiz answer checker, using === makes sure the number 0 never accidentally matches an unanswered empty text box.',
    [
      'Always prefer strict equality === and !== to avoid hidden type-conversion bugs.',
      'Check null explicitly with val === null, arrays with Array.isArray, and NaN with Number.isNaN.',
      'Global isNaN converts strings first, so Number.isNaN is much safer.'
    ],
    ['=== vs ==', 'Type Coercion', 'Number.isNaN']
  ),
  makeDirect(
    'TECH-WEB-018',
    'HTML, CSS and JavaScript',
    'ES6 Data & Immutability',
    'Easy',
    'Spread/Rest (`...`), Shallow Copy Limits & `structuredClone()`',
    'Contrast Spread vs Rest syntax (`...`), and why `{ ...obj }` fails deep-cloning nested objects unlike `structuredClone()`.',
    'Even though spread and rest both use three dots, rest collects remaining items together into one array or object, while spread unpacks items out into a new list or object. When you copy an object or array with spread, it makes only a one-level shallow copy, meaning nested objects inside still share the exact same reference with the original. Changing a nested field on the copy silently changes the original too. Modern JavaScript includes structuredClone to make a true deep copy of nested objects, arrays, Dates, Maps, and Sets safely.',
    'Cloning a student resume object with spread shares the nested education array, so editing a draft can overwrite the saved original; structuredClone copies every level cleanly.',
    [
      'Rest gathers remaining values together; spread unpacks values into a new array or object.',
      'Spread creates only a shallow one-level copy; nested objects still share memory.',
      'Use structuredClone for true deep copies of plain nested data, though it cannot copy functions.'
    ],
    ['Spread vs Rest', 'structuredClone', 'Deep Copy']
  ),
  makeDirect(
    'TECH-WEB-019',
    'HTML, CSS and JavaScript',
    'Functional Array Pipelines',
    'Easy',
    'map() vs filter() vs reduce() & Mutating vs Immutable Array Methods',
    'Contrast `map`, `filter`, and `reduce`, and name three common JavaScript array methods that silently mutate the original array in place!',
    'map transforms every item in an array and returns a brand-new array of the same length. filter returns a new shorter array keeping only items that pass a condition. reduce combines all items down into one single result, such as a sum, average, or grouped object. Watch out for methods that silently change the original array in place, such as sort, reverse, and splice. Also note that sort compares items as text by default unless you pass a numeric compare function like (a, b) => a - b, or use modern non-mutating methods like toSorted.',
    'Calling sort without copying on a list of student scores changes the original cached array globally and sorts 100 before 20 because it compares alphabetically like words.',
    [
      'map transforms items, filter selects matching items, and reduce combines them into one value.',
      'sort, reverse, and splice mutate the original array directly; copy first or use toSorted.',
      'Always pass a numeric comparator to sort numbers and an initial value to reduce.'
    ],
    ['map filter reduce', 'Array Mutation Trap', 'toSorted ES2023']
  ),
  makeDirect(
    'TECH-WEB-020',
    'HTML, CSS and JavaScript',
    'CSS Custom Properties & Maintainability',
    'Easy',
    'CSS Variables (`--var`), Semantic Styling & `@media print` Exports',
    'How do CSS Custom Properties (`--primary`, `var()`) improve theme maintainability over SASS/preprocessor variables, and how does `@media print` power zero-backend Resume PDFs?',
    'Unlike preprocessor variables that disappear after compiling, native CSS custom properties stay live inside the browser while the page runs. That lets you change an entire website theme from light mode to dark mode in a single line of JavaScript by updating variables at the root element. Meanwhile, @media print lets you define special styles used only when printing or saving a PDF, hiding navigation bars and buttons while formatting clean paper margins. Together, that lets students export sharp selectable-text PDF resumes right from the browser without needing a backend PDF server.',
    'Clicking the Dark Mode toggle updates root color variables instantaneously across every card, and clicking Print Resume hides the sidebar cleanly using print styles.',
    [
      'Native CSS variables stay live at runtime, making instant dark-mode theme switching simple.',
      'Always provide sensible fallback values inside var when needed.',
      '@media print hides UI buttons and navbars to generate crisp browser PDFs at zero server cost.'
    ],
    ['CSS Custom Properties', 'Dark Mode Cascade', '@media print PDF']
  ),

  // HTML, CSS & JAVASCRIPT — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-WEB-021',
    'HTML, CSS and JavaScript',
    'XSS Sanitization & Escaping',
    'Hard',
    'Eliminating DOM XSS While Dynamically Rendering Database Interview Answers & User Search Queries',
    'A search page shows the user query and database answers using innerHTML template strings. Typing an HTML image tag with an onerror script runs malicious JavaScript in the browser.',
    'Show styled dynamic cards safely while completely blocking Cross-Site Scripting attacks.',
    'When building dynamic UI HTML cards using JavaScript template literals, how do you safely prevent XSS without losing rich UI formatting?',
    'Checks whether you use textContent for plain labels, escape every interpolated variable in HTML templates, validate link URLs, and add a Content Security Policy.',
    [
      'Replace innerHTML with textContent anywhere you only display plain text, like a search banner, because textContent never runs HTML tags.',
      'When building styled card HTML with template strings, pass every database or user value through an escapeHtml helper that converts special characters like angle brackets and quotes into safe text.',
      'Check user-provided links so only http and https URLs are allowed, blocking javascript: links.',
      'Add a Content Security Policy header on the server as an extra layer of protection.'
    ],
    'Inserting raw user text or database values straight into innerHTML allows embedded script tags or image error handlers to run code inside student browsers. For plain labels, I switch immediately to textContent so the browser treats everything strictly as text. When building rich HTML cards with template literals, I wrap every dynamic variable in an escapeHtml helper, allow only http or https URLs on user links, and back it up with a strict Content Security Policy header.',
    'Think of a noticeboard inside a glass case: textContent puts plain printed letters behind glass, whereas unescaped innerHTML lets anyone sneak an active remote-control button onto the board.',
    [
      'Prefer textContent for plain text whenever HTML styling is not required.',
      'Escape every dynamic field inside HTML templates and block javascript: links in href.',
      'Do not blindly trust database text either—always escape when rendering.'
    ],
    ['DOM XSS', 'escapeHtml', 'javascript: URL Guard', 'CSP']
  ),
  makeTechUseCase(
    'TECH-WEB-022',
    'HTML, CSS and JavaScript',
    'Search Race Conditions (Stale Responses)',
    'Medium',
    'Fixing Buggy Search Results When Earlier Slow API Responses Arrive After Later Keystrokes',
    'A student types "java" and quickly deletes back to "c". Because the slower "java" reply arrives after the faster "c" reply, the screen shows Java results while the box says "c".',
    'Cut unnecessary search requests and prevent older slow responses from overwriting newer ones.',
    'Fast typing triggers overlapping `fetch()` searches whose responses arrive out of order, showing wrong results for an older query. How do you fix both excess requests and out-of-order overwrites?',
    'Checks whether you combine input debouncing to reduce calls with AbortController or a latest-request counter to ignore stale responses.',
    [
      'Wrap the search input with a 250 to 300 ms debounce timer so typing a whole word sends one API request instead of one per letter.',
      'Keep an AbortController for the current search request and cancel it right before starting a new search.',
      'Ignore expected AbortError messages inside catch, and double-check that the response still matches the latest request ID before updating the screen.'
    ],
    'Because network responses do not always arrive in the exact order they were sent, an older slow search can overwrite fresh results on screen. I solve both parts together: first, a short 300 ms debounce timer avoids firing useless requests mid-word; second, an AbortController cancels the previous in-flight fetch before sending the next one, while silently ignoring AbortError in catch. Checking a latest request counter too guarantees only the newest query can ever update the UI.',
    'Google Search autocomplete cancels old suggestions as soon as you type a new character so outdated results never flicker back over what you just typed.',
    [
      'Debouncing reduces total API calls, but does not prevent out-of-order race conditions alone.',
      'Use AbortController to cancel previous in-flight searches and ignore AbortError cleanly.',
      'Cancel active requests when leaving or switching tabs so stale data never updates hidden UI.'
    ],
    ['Async Race Condition', 'AbortController', 'Debouncing']
  ),
  makeTechUseCase(
    'TECH-WEB-023',
    'HTML, CSS and JavaScript',
    'Event Listener Memory Leaks & Duplicate Handlers',
    'Medium',
    'Fixing Bookmark Toggle Firing 5 Times Per Click After Re-Rendering Question Cards',
    'After changing filters several times, clicking a single Bookmark button suddenly triggers the API call five times at once.',
    'Stop duplicate click listeners from stacking up whenever cards re-render.',
    'After re-rendering filtered items in Vanilla JS, clicking a button fires its event handler multiple times (`2x, 3x, 5x`). Why, and how do you architect listeners cleanly once?',
    'Checks whether you spot addEventListener being called inside the render loop and move to one-time event delegation on the static parent container.',
    [
      'Find the bug: calling addEventListener on the outer list container or document inside the render function stacks an extra copy on every filter change.',
      'Move to event delegation attached strictly once when the page first loads, reading e.target.closest to catch clicks from newly rendered cards.',
      'Disable or track the button while the bookmark API call is running so rapid double clicks cannot fire twice.'
    ],
    'Calling addEventListener on a persistent container or document every time you re-render stacks duplicate handlers onto the same element, so five filter changes mean five API calls per click. Fixing it is clean: attach one single delegated click listener to the static parent container once when the page starts, using e.target.closest to find the clicked action button. Disabling the button briefly while the request finishes also prevents accidental rapid double clicks.',
    'It is like signing up for the same WhatsApp notification five times—you end up getting five identical pings for a single button tap.',
    [
      'Never attach listeners to document or outer wrappers inside a repeated render function.',
      'Attach one delegated click handler once on page load and use e.target.closest.',
      'Track loading state on toggle buttons to block accidental double clicks.'
    ],
    ['Event Delegation', 'Listener Leaks', 'Double-Click Guard']
  ),
  makeTechUseCase(
    'TECH-WEB-024',
    'HTML, CSS and JavaScript',
    'Responsive Mobile Overflow & Table Breakage',
    'Medium',
    'Fixing Horizontal Page Overflow at `375px` Mobile Caused by Wide Tables & Long `<pre>` Code Blocks',
    'A portal looks great on a laptop, yet on a 375px phone screen, wide history tables and long code lines make the whole page scroll awkwardly sideways.',
    'Keep the whole page locked cleanly to phone width without hiding real content.',
    'How do you systematically diagnose and fix horizontal overflow on `375px` mobile screens caused by wide tables, long URLs/code, or CSS Grid cards?',
    'Checks whether you locate the overflowing element, add min-width: 0 on Grid/Flex cards, and wrap tables and code blocks in local scroll containers.',
    [
      'Find the exact overflowing element quickly in DevTools by logging any element whose right edge passes window.innerWidth.',
      'Add min-width: 0 to Grid and Flex child cards because their default min-width allows wide code blocks to push the whole column past phone width.',
      'Wrap wide tables in a div with overflow-x: auto so only the table scrolls sideways inside its card.',
      'Give code blocks max-width: 100% with overflow-x: auto, and long URLs overflow-wrap: anywhere instead of slapping overflow-x: hidden onto body.'
    ],
    'Sideways scrolling on a 375px phone usually comes from wide tables, unbroken code blocks, or Flex and Grid cards keeping their default minimum width. First I locate the offending element in DevTools by comparing its right edge against the screen width. Then I add min-width: 0 on Grid and Flex cards, wrap wide tables in local overflow-x: auto boxes, and constrain code blocks and long links cleanly. I avoid putting overflow-x: hidden on body because that clips real text and breaks sticky navbars.',
    'On GitHub mobile, long lines of code scroll neatly inside their own little code box while the rest of the page stays steady and fits your phone screen.',
    [
      'Adding min-width: 0 on Grid and Flex children fixes most mysterious mobile overflow bugs.',
      'Wrap wide tables and code blocks in their own overflow-x: auto containers.',
      'Avoid putting overflow-x: hidden on body because it hides clipped content and breaks sticky headers.'
    ],
    ['Responsive CSS', 'min-width: 0', 'Table Overflow']
  ),
  makeTechUseCase(
    'TECH-WEB-025',
    'HTML, CSS and JavaScript',
    'Preventing CLS Layout Shifts',
    'Easy',
    'Eliminating Jarring Page Jumps (Cumulative Layout Shift) While Images & API Cards Load',
    'When opening a dashboard page, buttons and the footer appear near the top for a moment and then suddenly jump downward once images and API cards finish loading.',
    'Reserve layout space ahead of time so pages feel steady and calm while loading.',
    'Why do dynamically fetched dashboards suffer sudden vertical layout jumps (poor CLS) on load, and how do CSS & skeleton placeholders eliminate them cleanly?',
    'Checks whether you reserve explicit sizes on images, show fixed-height skeleton placeholders for async cards, and use font-display: swap.',
    [
      'Add explicit width and height or CSS aspect-ratio on images and avatars so the browser reserves their exact space before they download.',
      'Show simple skeleton loading cards with a minimum height inside async containers so the footer stays put while API data loads.',
      'Keep headers and filter bars visible right away instead of inserting sudden banners above buttons later.',
      'Use font-display: swap so custom web fonts do not leave text invisible while loading.'
    ],
    'Layout jumps happen when empty containers suddenly stretch open after API data arrives or when un-sized images pop into view, causing a poor Cumulative Layout Shift score and accidental clicks. Setting width and height or aspect-ratio on images reserves space immediately. Showing lightweight skeleton placeholders with reserved height while cards load keeps the footer steady and makes the site feel much faster and smoother.',
    'When YouTube loads your home feed, gray card silhouettes hold the exact layout steady until thumbnails pop in—so you never accidentally click the wrong video.',
    [
      'Reserve image space upfront with width and height or CSS aspect-ratio.',
      'Use skeleton placeholders or min-height containers so async data does not shove buttons around.',
      'Keeping CLS under 0.1 is a Core Web Vital standard for comfortable user experience.'
    ],
    ['Core Web Vitals CLS', 'Skeleton Loaders', 'aspect-ratio']
  ),
  makeTechUseCase(
    'TECH-WEB-026',
    'HTML, CSS and JavaScript',
    'Exam Timer Drift & Background Tab Throttling',
    'Medium',
    'Why a Student Countdown Exam Timer Slowed Down 3 Minutes When Switching Browser Tabs',
    'A timed exam countdown built by subtracting one second every setInterval tick loses several minutes whenever a student switches tabs because browsers slow down background timers.',
    'Keep countdown timers accurate even when tabs sleep, and enforce real deadlines on the server.',
    'Why does counting seconds inside `setInterval(..., 1000)` drift heavily when users switch browser tabs, and how do you build an accurate countdown timer in JavaScript?',
    'Checks whether you calculate remaining time from a fixed end timestamp instead of counting ticks, refresh on tab return, and verify time on the server.',
    [
      'Explain that Chrome and Firefox slow down setInterval timers in background tabs, sometimes running only once per minute, so subtracting 1 per tick drifts badly.',
      'Save a fixed target end timestamp when the quiz starts instead of counting down ticks.',
      'On every timer tick and when the visibilitychange event fires upon returning to the tab, calculate remaining seconds directly from the end time minus Date.now.',
      'For real exam security, save the start time in the database and reject late submissions on the server.'
    ],
    'Browsers aggressively throttle timers inside inactive tabs, so a naive seconds-- counter falls minutes behind while someone switches tabs or sleeps their laptop. The reliable fix is storing the fixed end timestamp when the exam starts and calculating remaining time as endTime minus Date.now on every tick and whenever the tab becomes visible again. For genuine exam fairness, the backend must also record the start time and enforce the deadline itself.',
    'An airport departure board checks the real current time against your flight time rather than counting seconds manually on a ticking wall clock.',
    [
      'Never rely on decrementing a counter inside setInterval for real countdowns.',
      'Calculate remaining time from a fixed deadline timestamp and refresh on visibilitychange.',
      'Browser timers are only for display; real exam deadlines must always be enforced on the server.'
    ],
    ['Timer Drift', 'Date.now Delta', 'Tab Throttling']
  ),
  makeTechUseCase(
    'TECH-WEB-027',
    'HTML, CSS and JavaScript',
    'Accessible Modals & Focus Management',
    'Easy',
    'Making Custom Popups/Modals Usable for Keyboard-Only & Screen-Reader Users',
    'A popup modal opens nicely with a mouse, yet pressing Escape does nothing, pressing Tab moves focus behind the dark overlay, and closing it leaves keyboard focus lost.',
    'Make popup dialogs easy and safe to use with just a keyboard and screen reader.',
    'What four accessibility features are essential when building a custom HTML/CSS/JS modal dialog (`role="dialog"`)?',
    'Checks whether you mention native dialog or dialog ARIA attributes, Escape to close, focus trapping inside the modal, and restoring focus on close.',
    [
      'Use the native HTML dialog element with showModal when possible because it handles Escape, backdrop, and focus trapping automatically.',
      'If building a custom div modal, add role="dialog", aria-modal="true", and a clear aria-labelledby title.',
      'Save the button that opened the modal, move focus inside when opened, keep Tab cycling strictly inside the modal, close on Escape, and restore focus to the original button when closed.'
    ],
    'A popup modal feels broken to keyboard and screen-reader users if Escape does not close it or Tab wanders behind the dark background. Using the built-in HTML dialog element with showModal solves backdrop, Escape closing, and focus trapping automatically. For custom modals, four essentials matter: dialog ARIA roles, Escape-key closing, trapping Tab focus inside while locking page scroll, and returning focus back to the trigger button when closed.',
    'Try opening any popup on your website without touching the mouse—you should be able to press Tab inside it, press Escape to shut it, and land right back where you started.',
    [
      'Native HTML dialog handles Escape, backdrop, and focus trapping with very little code.',
      'Always keep visible focus outlines using :focus-visible so keyboard users can see where they are.',
      'Restore focus back to the button that opened the modal once the modal closes.'
    ],
    ['HTML dialog', 'Focus Trap', 'aria-modal']
  ),
  makeTechUseCase(
    'TECH-WEB-028',
    'HTML, CSS and JavaScript',
    'Preventing Accidental Navigation Data Loss',
    'Easy',
    'Stopping Accidental Page Refresh or Nav Clicks Mid-Quiz & Mid-Resume Editing',
    'During a 30-question timed quiz, a student accidentally presses refresh or clicks a menu link and loses 20 minutes of selected answers with no warning.',
    'Protect unsaved exam or form answers without annoying users when nothing is unsaved.',
    'How do you warn students safely before losing unsaved form or active exam progress on accidental refreshes or link clicks?',
    'Checks whether you enable beforeunload strictly while edits or exams are active, disable it right before submitting, and auto-save drafts locally.',
    [
      'Attach the window beforeunload warning only while a quiz is active or a form has unsaved edits—never leave it on when idle.',
      'Turn off the active flag right before an intentional Submit click so normal completion never shows an annoying prompt.',
      'Auto-save draft answers to localStorage or sessionStorage on every click so even a sudden browser crash or power loss recovers progress.'
    ],
    'Without a guard, one accidental refresh or back swipe can erase twenty minutes of exam answers. I attach a window beforeunload listener only while a quiz is running or a form has unsaved changes, and turn it off right before an intentional submit so legitimate exits stay smooth. Auto-saving answers into localStorage after each click adds an even stronger safety net, letting students recover seamlessly if the browser crashes.',
    'Gmail warns you if you try to close an unsent email draft, saves it quietly in Drafts as you type, and stops warning the second you hit Send.',
    [
      'Enable beforeunload only while unsaved changes exist so normal browsing stays fast and clean.',
      'Disable the warning flag immediately before intentional form submission or navigation.',
      'Clear saved local drafts right after the server confirms successful submission.'
    ],
    ['beforeunload Guard', 'Unsaved Draft Recovery', 'bfcache']
  ),
  makeTechUseCase(
    'TECH-WEB-029',
    'HTML, CSS and JavaScript',
    'Smooth DOM Accordion & Animation State',
    'Easy',
    'Fixing Slow Accordion Rendering & Clipped Multi-Line Answers When Toggling 500 Questions',
    'An interview page animated accordions with a fixed max-height of 300px, cutting off longer answers silently, and rendering all 500 cards at once lagged on phones.',
    'Support answers of any length smoothly while keeping mobile rendering fast.',
    'Why does fixed `max-height: 300px` clip tall CSS accordions cleanly, and how do you animate/expand variable-height answers smoothly without DOM lag?',
    'Checks whether you drop hardcoded max-height limits in favor of CSS Grid 0fr-to-1fr or native details, update aria-expanded, and paginate cards.',
    [
      'Remove arbitrary max-height limits like 300px because long answers get cut off silently and short ones pause awkwardly when closing.',
      'Use CSS Grid grid-template-rows transitioning between 0fr and 1fr—or native HTML details and summary elements—so answers of any height expand cleanly.',
      'Paginate cards to 10 or 20 per page from the API so phones never render 500 heavy cards at once.',
      'Toggle aria-expanded on the button so screen readers announce whether an answer is open or closed.'
    ],
    'Hardcoding max-height: 300px clips longer interview answers silently and creates weird timing delays on short ones. Switching either to the CSS Grid 0fr-to-1fr trick or native HTML details and summary tags lets any answer expand smoothly regardless of length. Updating aria-expanded keeps screen readers informed, and paginating to 10 to 20 cards per page keeps scrolling fast on budget phones.',
    'Native FAQ accordions on help pages let short one-line answers and long multi-paragraph guides open completely without guessing pixel heights in advance.',
    [
      'Never hardcode a fixed max-height on dynamic database answers that vary in length.',
      'CSS Grid 0fr to 1fr or native HTML details handles variable heights cleanly.',
      'Paginate large lists instead of putting hundreds of complex cards into the DOM at once.'
    ],
    ['CSS Grid Accordion', 'max-height Trap', 'DOM Pagination']
  ),
  makeTechUseCase(
    'TECH-WEB-030',
    'HTML, CSS and JavaScript',
    'Zero-Build Frontend Architecture & Safe State Modules',
    'Easy',
    'Organizing Vanilla JS Across Multi-Page Apps Without Global Name Collisions (`activeCategory` Clashes)',
    'Two separate JavaScript files loaded on the same page both declare a top-level variable named activeCategory, crashing the page with an already-declared error.',
    'Keep JavaScript file variables private and avoid global name collisions.',
    'Why do classic multi-`<script>` Vanilla JS apps suffer global namespace collisions (`Identifier already declared`), and how do you eliminate them cleanly?',
    'Checks whether you explain shared global scope across classic scripts and isolate code using ES modules or an IIFE closure.',
    [
      'Explain that classic script tags share one single global scope, so two files cannot both declare top-level variables or functions with the same name.',
      'When serving over HTTP, use script type="module" so every file automatically gets its own private scope and strict mode.',
      'When files might also be opened directly with file://, wrap each script in an immediately invoked function expression (IIFE) and expose only one shared object like window.api.'
    ],
    'Classic script tags share one flat global environment, so two files accidentally defining render or activeCategory crash immediately. Adding type="module" to script tags solves this cleanly over HTTP by giving every file private scope and strict mode. If a multi-page vanilla JS app also needs to open directly over file://, wrapping each file inside an IIFE closure and exposing only one intentional object like window.api prevents collisions permanently.',
    'Think of keeping each student notes inside their own separate notebook instead of everyone writing on the same single whiteboard where names accidentally overwrite each other.',
    [
      'ES modules give every file private scope and strict mode automatically over HTTP.',
      'IIFE wrappers prevent name clashes even when a page opens directly via file://.',
      'Pair isolated scripts with data-* event delegation so you do not need global onclick functions.'
    ],
    ['IIFE Isolation', 'ES Modules', 'Global Namespace Hygiene']
  )
];
