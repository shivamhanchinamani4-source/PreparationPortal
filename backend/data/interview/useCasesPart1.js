/**
 * General Real-World Use Case Interview Questions — Part 1 (50 Questions)
 * Categories:
 * 1. Problem-Solving Scenarios (10)
 * 2. Software Development Scenarios (10)
 * 3. Database and SQL Scenarios (10)
 * 4. Operating System Scenarios (10)
 * 5. Computer Networks Scenarios (10)
 */

const makeUseCase = (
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
  section: 'Real-World Use Case Questions',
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
  // 1. PROBLEM-SOLVING SCENARIOS (UC-PS-001 to UC-PS-010)
  // =========================================================================
  makeUseCase(
    'UC-PS-001',
    'Problem-Solving Scenarios',
    'Traffic Spike & Scalability',
    'Medium',
    'Handling Simultaneous Traffic Spikes on an E-Commerce Flash Sale',
    'During a big festival sale, an online store suddenly goes from 200 users to 25,000 users at once, and the checkout page starts timing out.',
    'Find what is slowing the site down and keep browsing and checkout fast under heavy load.',
    'Your shopping website becomes extremely slow when thousands of users access it simultaneously. How would you diagnose and fix the problem?',
    'Checks real metrics first to find the bottleneck, then suggests caching, a CDN, database tuning, and background queues.',
    [
      'Check server CPU, memory, slow database logs, and error logs to find the exact bottleneck.',
      'Serve images and static files from a CDN and cache popular product pages in Redis.',
      'Add proper database indexes and use read replicas to handle product browsing traffic.',
      'Move slow tasks like sending confirmation emails to a background queue and add load-balanced auto-scaling.'
    ],
    'First, I would check monitoring metrics like CPU usage, memory, and slow database queries to see whether the problem is the web server or the database. Next, I would cache popular product pages in Redis and serve images through a CDN so most requests do not hit the database. For checkout, I would optimize indexes and tune database connection pools so writes stay fast. Finally, I would move tasks like sending email invoices to a background queue and add auto-scaling behind a load balancer.',
    'Amazon Prime Day and Flipkart Big Billion Days use Redis caching, CDNs, read replicas, and queues to handle millions of shoppers without crashing checkout.',
    [
      'Measure the real bottleneck before adding more servers.',
      'Separate heavy read traffic from important write actions like checkout.',
      'Send non-urgent tasks like emails and PDF bills to background queues.'
    ],
    ['Load Balancing', 'Redis Caching', 'CDN', 'Message Queues', 'Database Indexing']
  ),
  makeUseCase(
    'UC-PS-002',
    'Problem-Solving Scenarios',
    'Concurrent Exam Portal',
    'Medium',
    'Sustaining High Concurrency in a Campus Placement Portal',
    'A college schedules an online test at 10:00 AM, and 4,000 students log in and open the questions within 30 seconds.',
    'Stop login overloads, avoid fetching the same question paper thousands of times, and make sure final submissions do not fail.',
    'Thousands of students attempt to start an online aptitude test at the exact same minute. How would you keep the portal fast and reliable?',
    'Knows how to cache shared exam data, avoid a big spike at the end with autosave, and test load in advance.',
    [
      'Store the exam question paper in Redis before 10:00 AM so the database is not hit by every student.',
      'Use stateless JWT login tokens and serve static frontend files through a CDN.',
      'Auto-save student answers every 15 to 30 seconds and retry failed submits with a short growing delay.',
      'Run load tests before exam day using tools like k6 or JMeter.'
    ],
    'Since every student opens the same exam paper, hitting the database 4,000 times at once will overload it. I would load the questions into Redis before the exam starts and serve static pages through a CDN. I would also use stateless JWT tokens so login checks stay fast. To stop a huge write spike when time runs out, I would auto-save answers every 15 to 30 seconds and retry failed submissions smoothly with a growing delay.',
    'Exam portals like HackerRank and TCS iON load question bundles early and auto-save answers periodically so end-of-test rushes do not drop submissions.',
    [
      'Cache shared exam questions instead of querying the database for every student.',
      'Use periodic autosave to avoid a massive submit spike at the end.',
      'Load-test the expected peak user count before exam day.'
    ],
    ['Thundering Herd', 'In-Memory Caching', 'Autosave Sync', 'Load Testing']
  ),
  makeUseCase(
    'UC-PS-003',
    'Problem-Solving Scenarios',
    'Missing Exam Submissions',
    'Medium',
    'Investigating Lost Answers After Exam Submission',
    'Twenty students say they clicked Submit on an online coding test, yet their dashboard shows zero attempted questions.',
    'Find where the submitted answers were lost and redesign the flow so valid answers are never dropped.',
    'Students report that their answers are not saved after clicking Submit on an online test. How would you investigate and permanently fix this?',
    'Traces the full path from browser to API to database, and uses safe retries with unique submission IDs.',
    [
      'Check browser network logs and server logs for failed POST errors like 401 token expiry, timeouts, or 500 errors.',
      'Check if student login tokens expired during the exam, causing the final submit to fail silently.',
      'Keep a draft copy in browser storage until the server confirms the save with HTTP 200 and a receipt ID.',
      'Use a unique attempt ID on the backend so retrying a submit never saves duplicate answers or loses scores.'
    ],
    'I would start by checking server logs and database entries around the time the students clicked Submit to look for errors like expired login tokens, timeouts, or silent client failures. In long tests, expired JWT tokens often cause the final submit request to fail. To fix this permanently, I would auto-save drafts in browser storage and refresh tokens before they expire. On the backend, I would confirm the database save before sending HTTP 200 and use a unique attempt ID so retries are completely safe.',
    'Google Forms and Coursera save draft answers in the browser and keep retrying on weak Wi-Fi until the server confirms receipt.',
    [
      'Keep local draft answers until the server confirms they are saved.',
      'Plan for login tokens expiring during 60 to 90 minute exams.',
      'Use a unique attempt ID so retrying a submission is always safe.'
    ],
    ['Idempotency', 'Session Expiry', 'Error Logging', 'Transaction Safety']
  ),
  makeUseCase(
    'UC-PS-004',
    'Problem-Solving Scenarios',
    'Data Deduplication Pipeline',
    'Easy',
    'Preventing Duplicate Attendance Records From IoT Card Readers',
    'A hostel gate card scanner sometimes sends two identical scan events within 1 second when a student holds their card too long.',
    'Stop duplicate entries from being saved without blocking a real scan 10 minutes later.',
    'An RFID attendance system records duplicate entries when students tap their card for a fraction of a second too long. How do you solve this?',
    'Understands short-time deduplication keys (debouncing) using a fast cache with expiry.',
    [
      'Check the time gap between an accidental double-read and a real second entry.',
      'Create a short-lived key in Redis combining the student ID and gate ID with a 5 to 10 second expiry.',
      'Ignore any repeat scan that arrives while that key still exists.',
      'Add a database constraint so identical timestamps cannot be saved twice.'
    ],
    'This is a simple debouncing problem. When a scan arrives at the backend, I would store a temporary key in Redis combining the student ID and gate ID with a 5 to 10 second expiry time. If the same card scans again within that short window, the server ignores it as a duplicate tap. Once the key expires, a real entry minutes later is recorded normally.',
    'Metro smart-card gates and UPI payment systems use short-lived duplicate checks to ignore accidental double taps within a few seconds.',
    [
      'Block rapid repeat scans while allowing real entries later.',
      'Redis keys with a short expiry make deduplication fast and automatic.',
      'Document the chosen wait window clearly for the operations team.'
    ],
    ['Debouncing', 'Redis TTL', 'Idempotency Key', 'Event Ingestion']
  ),
  makeUseCase(
    'UC-PS-005',
    'Problem-Solving Scenarios',
    'Notification Fatigue & Batching',
    'Easy',
    'Fixing Email Flood When Assignments Update Multiple Times',
    'A professor edits quiz details 12 times in 15 minutes, which sends 12 separate emails to 300 students (3,600 emails) and hits email limits.',
    'Send timely updates without spamming student inboxes or exceeding daily email quotas.',
    'Whenever an instructor edits a course announcement repeatedly, students get flooded with duplicate emails. How would you redesign this?',
    'Separates saving an edit from sending emails by using a short delayed background queue.',
    [
      'Stop sending emails immediately inside the save API request.',
      'Schedule a background email job with a 5-minute delay using the announcement ID as the key.',
      'If more edits happen during those 5 minutes, update the pending job instead of creating a new email.',
      'Limit how many emails workers send per minute so provider quotas are respected.'
    ],
    'Instead of sending an email every time the professor clicks Save, I would queue a delayed email job with a 5-minute wait tied to the announcement ID. If the professor makes more edits within those 5 minutes, the pending job just updates with the latest text and resets its timer. Once the edits stop, students receive one clean email with the final details. This protects inboxes and avoids hitting SMTP rate limits.',
    'GitHub and Slack wait a few minutes before emailing active comment threads so several quick edits combine into a single email.',
    [
      'Never send emails directly inside a user save request.',
      'Combine rapid updates into one message using a short delay.',
      'Throttle background workers to stay within email provider limits.'
    ],
    ['Background Jobs', 'Batching', 'Rate Limiting', 'Asynchronous Processing']
  ),
  makeUseCase(
    'UC-PS-006',
    'Problem-Solving Scenarios',
    'Search Relevance & UX',
    'Medium',
    'Slow Prefix Search Over 100,000 Library Books',
    'A college library website freezes for 4 seconds on every letter a student types because each keystroke runs a wildcard LIKE search on 100,000 books.',
    'Make book search suggestions respond in under 100 ms without overloading the database.',
    'Every keystroke in a search box runs a wildcard SQL query on 100,000 rows and slows down the site. How would you fix it?',
    'Uses frontend debouncing, request cancellation, and proper search indexing instead of leading-wildcard scans.',
    [
      'Wait 300 ms after the user stops typing before calling the API, and cancel old pending requests.',
      'Replace leading-wildcard LIKE searches because they force the database to scan every row.',
      'Use a full-text index, a prefix index, or a search tool like Elasticsearch.',
      'Return only the top 10 matching book titles and IDs instead of full records.'
    ],
    'A leading wildcard query cannot use a normal B-Tree index, so every keystroke forces the database to scan all 100,000 rows. On the frontend, I would add a 300 millisecond debounce, require at least 2 or 3 letters, and cancel older requests using AbortController. On the backend, I would switch to a full-text index or prefix search and return only the top 10 matching titles. I can also cache popular search terms in Redis for instant results.',
    'Amazon and Swiggy search bars wait around 250 to 300 milliseconds after typing and use dedicated search indexes with caching for fast suggestions.',
    [
      'Leading wildcards skip normal B-Tree indexes and cause full table scans.',
      'Debouncing on the frontend cuts down unnecessary API calls.',
      'Return only the fields needed for the dropdown, such as ID and title.'
    ],
    ['Debouncing', 'Full-Text Index', 'AbortController', 'Projection']
  ),
  makeUseCase(
    'UC-PS-007',
    'Problem-Solving Scenarios',
    'Double Booking Prevention',
    'Hard',
    'Preventing Two Students From Booking the Last Auditorium Seat',
    'During placement talk registration, 500 students click Reserve on the last remaining seat at the same time, creating 3 bookings for 1 seat.',
    'Make sure only one student can ever book the last seat, even when hundreds click together.',
    'Two users click Book simultaneously on the very last available ticket or seat and both receive confirmations. How do you prevent this race condition?',
    'Knows why checking then updating in app code fails, and uses atomic SQL updates, row locks, and unique constraints.',
    [
      'Avoid reading seat status in code and updating it in a second separate query.',
      'Use a database transaction with a conditional atomic UPDATE or a row lock using SELECT FOR UPDATE.',
      'Add a unique constraint on the event ID and seat number in the database as a final safety net.',
      'Check that 1 row was updated before confirming; otherwise return HTTP 409 Conflict.'
    ],
    'Checking if a seat is free in one query and booking it in a second query creates a race condition when two users arrive together. To fix it, I would run an atomic conditional update inside a database transaction that marks the seat booked only if its status is still available. I would also check that exactly 1 row was updated before returning success, and send HTTP 409 Conflict to anyone else. Adding a unique constraint on the event ID and seat number makes double bookings impossible.',
    'BookMyShow and IRCTC lock a seat atomically in the database during checkout and enforce unique keys so two people cannot pay for the same seat.',
    [
      'Disabling a button in the frontend cannot stop simultaneous requests.',
      'Use atomic database updates or row locks to avoid check-then-act races.',
      'Return a clear HTTP 409 message when a seat is already taken.'
    ],
    ['Race Condition', 'Atomic Update', 'Pessimistic Locking', 'Database Constraints']
  ),
  makeUseCase(
    'UC-PS-008',
    'Problem-Solving Scenarios',
    'File Upload Reliability',
    'Medium',
    'Handling Large PDF Resume Uploads Over Slow Campus Wi-Fi',
    'Students uploading 15 MB portfolio PDFs through the main Node.js server cause timeouts and eat up server memory.',
    'Make large file uploads reliable on slow networks without slowing down the backend API.',
    'Users on slow mobile networks complain that large file uploads time out and overload your application server. How would you redesign the upload flow?',
    'Suggests validating file type and size, then uploading directly to cloud storage with pre-signed URLs.',
    [
      'Check the file type and maximum size on both the frontend and backend, such as PDF only under 5 MB.',
      'Stop sending large files through the Node.js server memory and use short-lived pre-signed URLs to upload directly to S3 or Google Cloud Storage.',
      'Show a clear upload progress bar and let users retry if the connection drops.',
      'Save only the final verified file URL or key in the database once upload completes.'
    ],
    'Sending large PDFs through the Express server wastes RAM and blocks request handling on slow connections. Instead, I would validate the file type and size first, then generate a short-lived pre-signed upload URL on the backend. The browser uploads the file directly to cloud object storage like S3 with a progress bar. Once it finishes, the frontend sends just the file key to the backend to save in the student profile.',
    'LinkedIn and Google Drive upload attachments directly to cloud storage using signed URLs instead of passing file bytes through API servers.',
    [
      'Do not buffer large uploaded files inside your API server memory.',
      'Always validate file type, MIME type, and maximum size.',
      'Pre-signed URLs offload upload bandwidth safely to cloud storage.'
    ],
    ['Pre-Signed URLs', 'Streaming', 'Object Storage', 'Bandwidth Offloading']
  ),
  makeUseCase(
    'UC-PS-009',
    'Problem-Solving Scenarios',
    'Graceful Degradation',
    'Medium',
    'Keeping a Placement Portal Usable When External Code Runner Is Down',
    'An external code runner service goes down for maintenance, and the entire Coding page crashes with a blank 500 error screen.',
    'Keep the rest of the coding page working so students can still read problems, write code, and check past submissions.',
    'Your platform depends on a third-party microservice that suddenly goes offline. How do you stop it from breaking your whole app?',
    'Uses strict timeouts, isolates external calls, returns HTTP 503 for the down feature, and keeps other features running.',
    [
      'Wrap all third-party API calls in a separate service module with a short timeout like 3 to 5 seconds.',
      'Return a clear HTTP 503 message saying code execution is temporarily unavailable without crashing other routes.',
      'Keep reading problems, editing drafts, and viewing submission history working independently.',
      'Add a circuit breaker so failing calls return immediately instead of stalling the server.'
    ],
    'One external service going down should never crash the whole app. I would isolate calls to the code runner behind a service wrapper with a short timeout and a circuit breaker. When it times out or fails, the server returns HTTP 503 with a friendly message explaining that execution is temporarily unavailable. Meanwhile, students can still browse problems, save code drafts, and review past submissions normally.',
    'Netflix uses circuit breakers and fallbacks so that if a recommendation service goes down, the homepage still loads cached movie rows.',
    [
      'Always set short timeouts on calls to external APIs.',
      'Use HTTP 503 for temporary external outages and keep other features alive.',
      'Do not block unrelated pages when an optional service is offline.'
    ],
    ['Graceful Degradation', 'Circuit Breaker', 'Timeouts', 'Fault Isolation']
  ),
  makeUseCase(
    'UC-PS-010',
    'Problem-Solving Scenarios',
    'Timezone & Scheduling Bugs',
    'Easy',
    'Fixing Missed Interview Slot Reminders Across Timezones',
    'A remote hiring drive invites students in India, Singapore, and Europe, and many join 5.5 hours early or late because of wrong local times.',
    'Make interview scheduling and reminders accurate for users in every timezone.',
    'Global users complain that scheduled interview times appear shifted in their dashboard and reminder emails. How do you fix this?',
    'Stores all timestamps in UTC in the database and converts them to the user local timezone on display.',
    [
      'Store every timestamp in UTC ISO-8601 format in the database instead of local server time.',
      'Always pass UTC timestamps or explicit timezone offsets in API requests and responses.',
      'Convert UTC to the user browser timezone on the frontend and show the timezone label clearly, such as IST.',
      'Include the timezone abbreviation in all reminder emails.'
    ],
    'Time shift bugs happen when apps mix server local time with user local time. The standard fix is to store every interview timestamp strictly in UTC inside the database and send ISO-8601 UTC strings in API responses. On the frontend, I would convert UTC into the user local timezone using Intl.DateTimeFormat and display the label clearly, such as 10:00 AM IST. I would also mention the timezone inside every reminder email.',
    'Google Calendar stores event times in UTC along with the event timezone so guests around the world always see the correct local time.',
    [
      'Always store timestamps in UTC inside the database.',
      'Never drop timezone offsets when saving user-entered dates.',
      'Show clear timezone labels in dashboards and reminder emails.'
    ],
    ['UTC Normalization', 'ISO-8601', 'IANA Timezones', 'Localization']
  ),

  // =========================================================================
  // 2. SOFTWARE DEVELOPMENT SCENARIOS (UC-SD-001 to UC-SD-010)
  // =========================================================================
  makeUseCase(
    'UC-SD-001',
    'Software Development Scenarios',
    'REST API Versioning',
    'Medium',
    'Evolving a Public API Without Breaking Existing Mobile Apps',
    'Your backend team wants to rename fields in the student profile API, but 10,000 older Android app installs still expect the old JSON format.',
    'Ship the updated API structure without breaking older mobile apps.',
    'You need to change the JSON response structure of an API already used by mobile apps in production. How do you manage the change safely?',
    'Knows how to use additive changes, versioned routes like v1 and v2, and gradual deprecation.',
    [
      'Try additive changes first by adding new fields while keeping old fields available.',
      'If a breaking change is unavoidable, create a v2 endpoint while keeping v1 running.',
      'Send deprecation headers and track how much traffic still hits v1.',
      'Shut down v1 only after most users have updated to the newer app version.'
    ],
    'Changing a live API response directly will break mobile apps for users who have not updated yet. First, I would check if I can add the new fields while keeping the old ones so older apps keep working. If the structure must change completely, I would launch a new v2 route while keeping v1 alive. Then I would monitor v1 traffic logs, give users a deprecation notice, and retire v1 only when usage drops near zero.',
    'Stripe versions its API by date header and keeps older versions working for years so merchants can upgrade at their own pace.',
    [
      'Never rename or delete fields silently on a live API.',
      'Additive changes avoid unnecessary version splits.',
      'Track old version traffic before removing it.'
    ],
    ['API Versioning', 'Backward Compatibility', 'Deprecation Policy', 'REST Design']
  ),
  makeUseCase(
    'UC-SD-002',
    'Software Development Scenarios',
    'Authentication & Security',
    'Easy',
    'Protecting Login Endpoints From Brute-Force Password Guessing',
    'Security logs show an attacker IP trying 500 common passwords per minute against student login accounts.',
    'Block automated password guessing while keeping normal student logins working.',
    'A user or automated script repeatedly enters incorrect passwords on your login form. What security measures would you implement?',
    'Combines IP rate limiting, account cooldowns, generic error messages, and hashed passwords.',
    [
      'Add IP and email rate limiting that returns HTTP 429 after too many tries.',
      'Track failed attempts per account and trigger a temporary cooldown or CAPTCHA after 5 failures.',
      'Show a generic message like Invalid email or password so attackers cannot guess valid emails.',
      'Hash all passwords with bcrypt and log repeated failed attempts for review.'
    ],
    'I would protect the login route with multiple layers. First, I would add rate limiting using a tool like express-rate-limit to block bots by IP and return HTTP 429. Second, I would track failed attempts per account and add a cooldown or temporary lock after 5 wrong tries. Third, I would return a generic message saying Invalid credentials so attackers cannot tell if an email exists. Of course, all passwords must be hashed with bcrypt and failed logins should be logged.',
    'Banking apps and GitHub lock logins temporarily after repeated wrong passwords and email alerts when unusual login bursts occur.',
    [
      'Combine IP rate limits with per-account failed-attempt counters.',
      'Do not reveal whether an email exists in login error messages.',
      'Always store passwords using a strong salted hash like bcrypt.'
    ],
    ['Rate Limiting', 'Brute-Force Protection', 'Account Lockout', 'bcrypt']
  ),
  makeUseCase(
    'UC-SD-003',
    'Software Development Scenarios',
    'Git & Release Workflow',
    'Easy',
    'Safely Deploying a Critical Bug Fix While Features Are Mid-Development',
    'A payment bug is affecting live users on the main branch, while two unfinished features are already merged into the develop branch.',
    'Release only the urgent bug fix right away without shipping unfinished features.',
    'Production has an urgent bug, but your development branch contains unfinished work. How do you deploy just the fix cleanly using Git?',
    'Creates a hotfix branch from main, tests and deploys it, then merges it back into develop.',
    [
      'Create a new hotfix branch directly from main or the live release tag, not from develop.',
      'Make the smallest needed fix, add a test for the bug, and get a quick review.',
      'Merge the hotfix branch into main and deploy it to production.',
      'Merge the same hotfix back into develop so the bug does not return in the next release.'
    ],
    'I would create a hotfix branch directly from the main branch rather than develop, so the unfinished features stay completely out of production. Then I would apply only the minimal fix, add a regression test, and review it quickly. After merging into main and deploying, I would merge the same hotfix back into develop. That way, the bug stays fixed in future releases too.',
    'Engineering teams using GitFlow cut hotfix branches from production tags so urgent fixes ship in minutes without waiting for ongoing features.',
    [
      'Always branch urgent hotfixes from main, not from develop.',
      'Merge the hotfix back into develop so it is not lost later.',
      'Include a regression test with every production bug fix.'
    ],
    ['Git Hotfix', 'Branching Strategy', 'CI/CD', 'Regression Testing']
  ),
  makeUseCase(
    'UC-SD-004',
    'Software Development Scenarios',
    'Secret Management',
    'Easy',
    'Remediating an API Key Accidentally Committed to GitHub',
    'A junior teammate accidentally pushed the backend .env file containing a MongoDB password and payment key to a public GitHub repo.',
    'Stop the leaked keys from being misused immediately and prevent future leaks.',
    'Someone in your team accidentally pushed database passwords and API keys to GitHub. What immediate and long-term steps do you take?',
    'Rotates leaked keys first before cleaning Git history, then adds .gitignore and secret scanning.',
    [
      'Immediately revoke and rotate every exposed password, API key, and JWT secret.',
      'Add .env to .gitignore and untrack it from Git using git rm cached.',
      'Clean the secret from Git history with git filter-repo if needed.',
      'Turn on secret scanning or pre-commit hooks and share only a placeholder .env.example file.'
    ],
    'Automated bots scan public GitHub repos within seconds, so deleting the commit alone is not safe. First, I would immediately revoke and rotate every leaked password, API key, and JWT secret. Second, I would untrack the .env file, add it to .gitignore, and scrub the old commit history with git filter-repo. Long term, I would commit only an .env.example file with empty placeholders and enable secret scanning in GitHub or pre-commit hooks.',
    'AWS and GitHub automatically scan public commits for leaked access keys and alert or disable exposed credentials quickly.',
    [
      'Rotate leaked keys immediately before spending time cleaning Git history.',
      'Only commit .env.example with placeholder values.',
      'Use pre-commit or CI secret scanners to catch mistakes early.'
    ],
    ['Secret Rotation', 'Git Security', 'Environment Variables', 'Secret Scanning']
  ),
  makeUseCase(
    'UC-SD-005',
    'Software Development Scenarios',
    'Pagination & Payload Size',
    'Easy',
    'Fixing Slow Dashboard Load Due to Returning 10,000 Records at Once',
    'The admin student directory API returns all 10,000 student records along with full test histories in one huge 28 MB JSON response.',
    'Make the admin dashboard load quickly and keep memory usage low as data grows.',
    'Your admin table takes 8 seconds to load because the API returns all database rows in one payload. How would you optimize it?',
    'Adds server-side pagination, selects only needed fields, and filters or sorts in the database.',
    [
      'Add server-side pagination with page and limit parameters capped around 20 to 50 rows.',
      'Use field projection to return only visible table columns and leave out large nested arrays.',
      'Run search and sorting inside indexed database queries instead of in JavaScript memory.',
      'Use Mongoose lean queries so the backend skips heavy document wrapper overhead.'
    ],
    'Sending 10,000 full records at once slows down both the server and the browser. I would add server-side pagination with page and limit capped at 50 items per request. I would also select only the columns shown in the table, like name, email, and branch, and load detailed test history only when an admin opens one student. Finally, I would move search and sorting to indexed database queries and use lean queries in Mongoose.',
    'GitHub issue lists and Gmail inboxes return 25 to 50 items per page and load full details only when you click an item.',
    [
      'Always set a maximum limit on paginated API endpoints.',
      'Exclude large nested arrays from summary list views.',
      'Do filtering and sorting in the database instead of in server memory.'
    ],
    ['Server-Side Pagination', 'Field Projection', 'Payload Optimization', 'Mongoose Lean']
  ),
  makeUseCase(
    'UC-SD-006',
    'Software Development Scenarios',
    'Input Validation & XSS',
    'Medium',
    'Stopping Stored XSS in a Student Project Showcase Forum',
    'A student submits a malicious script tag in their project bio, and every visitor browser executes that JavaScript automatically.',
    'Block malicious HTML and scripts in both backend storage and frontend display.',
    'Users can submit text descriptions that appear on other users pages, and someone injected JavaScript that runs in visitors browsers. How do you fix this?',
    'Recognizes Stored XSS and prevents it using safe rendering, backend validation, HttpOnly cookies, and CSP headers.',
    [
      'Stop using innerHTML for user input; use textContent or escape HTML characters before displaying text.',
      'Validate and sanitize incoming text on the backend to reject unwanted script or HTML tags.',
      'Store auth tokens in HttpOnly cookies so JavaScript cannot read them.',
      'Add a strict Content-Security-Policy header to block inline scripts.'
    ],
    'This is a Stored Cross-Site Scripting, or XSS, attack. On the frontend, I would never put untrusted user text into innerHTML; I would use textContent or escape special HTML characters so scripts render as harmless plain text. On the backend, I would sanitize inputs and add Content-Security-Policy headers using Helmet. I would also store session tokens in HttpOnly cookies so even if a script ran, it could not steal them.',
    'Stack Overflow cleans user-submitted Markdown on the server and uses strict Content Security Policy headers to protect millions of visitors.',
    [
      'Use textContent or HTML escaping instead of raw innerHTML.',
      'Validate inputs on the backend and encode data on output.',
      'Add Content-Security-Policy and HttpOnly cookies for extra protection.'
    ],
    ['XSS Prevention', 'Output Encoding', 'Content Security Policy', 'Input Validation']
  ),
  makeUseCase(
    'UC-SD-007',
    'Software Development Scenarios',
    'Environment Parity',
    'Easy',
    'Eliminating "Works on My Machine" Deployment Failures',
    'A backend service works on a developer Windows laptop with Node 22, but crashes on the Linux production server running Node 18.',
    'Make builds and runtime behavior match across local laptops, testing, and production.',
    'Your app works locally on every developer laptop but fails on the staging server. How do you solve "works on my machine" issues?',
    'Uses committed lockfiles, pinned runtime versions, clean env configs, and Docker containers.',
    [
      'Commit package-lock.json and install exact versions with npm ci in builds.',
      'Pin the Node version using engines or .nvmrc and build file paths with path.resolve instead of hardcoded slashes.',
      'Keep environment settings in .env files and validate required variables when the app starts.',
      'Run the app inside Docker so every machine uses the exact same OS and runtime.'
    ],
    'These failures usually come from different runtime versions, mismatched packages, or Windows versus Linux file path differences. First, I would commit package-lock.json, use npm ci, pin the Node version, and use Node path helpers instead of hardcoded slashes. I would also validate required environment variables at startup. For true consistency across dev, staging, and production, I would package the app in a Docker container.',
    'Many web teams build Docker images in GitHub Actions so the exact same tested container runs in staging and production.',
    [
      'Always commit lockfiles like package-lock.json to Git.',
      'Use path.join or path.resolve instead of hardcoded backslashes.',
      'Docker keeps the OS, runtime, and dependencies identical everywhere.'
    ],
    ['Docker', 'Lockfiles', 'CI/CD Parity', 'Environment Config']
  ),
  makeUseCase(
    'UC-SD-008',
    'Software Development Scenarios',
    'Zero-Downtime Schema Migration',
    'Hard',
    'Renaming a Required Database Column Without Downtime',
    'You need to split fullName into firstName and lastName in a live database with 500,000 rows without taking the app offline.',
    'Change the database schema safely while live users keep reading and writing data.',
    'How do you rename or split a column in a busy production database without causing downtime or failing live queries?',
    'Explains the Expand-and-Contract pattern with parallel writes, batched backfill, and delayed cleanup.',
    [
      'Expand: add the new nullable firstName and lastName columns while keeping fullName.',
      'Dual write and backfill: update code to write both old and new columns, then fill old rows in small batches.',
      'Switch reads: update the app to read from firstName and lastName with fallback to fullName.',
      'Contract: drop fullName only after all running servers use the new columns.'
    ],
    'Renaming or dropping a column directly breaks running servers during deployment. Instead, I use the Expand-and-Contract pattern. First, I add the new firstName and lastName columns as nullable without removing fullName. Next, I deploy code that writes to both old and new columns and backfill old rows in small batches so the database does not lock up. Finally, I switch reads to the new columns and drop fullName only after every server runs the updated code.',
    'GitHub and Shopify use multi-step expand-and-contract migrations on huge tables so rolling deployments never hit missing-column errors.',
    [
      'Avoid dropping or renaming live columns in the same release as code changes.',
      'Backfill old data in small batches to prevent database locks.',
      'Keep every migration step safe for both old and new server code.'
    ],
    ['Expand-Contract Pattern', 'Zero-Downtime Migration', 'Dual Writing', 'Backfill']
  ),
  makeUseCase(
    'UC-SD-009',
    'Software Development Scenarios',
    'Testing Pyramid & CI',
    'Medium',
    'Stopping Repeated Regressions During Weekly Releases',
    'Every Friday release breaks an old working feature like login, CSV export, or scoring because testing is done only by manual clicking.',
    'Set up fast, practical automated tests that catch bugs early without slowing down the team.',
    'Manual QA keeps missing regression bugs every sprint. How would you build an automated test strategy for a small engineering team?',
    'Follows the Testing Pyramid with unit tests, API integration tests, a few end-to-end tests, and CI checks.',
    [
      'Write fast unit tests for key logic such as scoring math, input checks, and parsers.',
      'Add API integration tests covering login, role permissions, and main endpoints.',
      'Add 3 to 5 end-to-end smoke tests for critical flows like login, quiz submit, and dashboard load.',
      'Run the test suite automatically on every pull request before allowing a merge.'
    ],
    'Instead of starting with hundreds of slow UI tests, I follow the Testing Pyramid. I would begin with fast unit tests for core business logic like scoring formulas and validators. Then I would add API integration tests to check authentication, permissions, and main endpoints. On top, I would keep 3 to 5 end-to-end tests for critical flows like login and submission. Running all of these automatically on every pull request catches regressions before they reach main.',
    'Most web teams block pull request merges in GitHub Actions until automated unit and API tests pass.',
    [
      'Focus tests on core business rules and permission checks first.',
      'Keep tests reliable by avoiding real calls to external internet services.',
      'Run automated checks inside every pull request.'
    ],
    ['Testing Pyramid', 'Integration Testing', 'CI Gatekeeping', 'Regression Prevention']
  ),
  makeUseCase(
    'UC-SD-010',
    'Software Development Scenarios',
    'Caching Consistency',
    'Medium',
    'Fixing Stale Price Display After Admin Updates Product Cost',
    'An admin drops a course price from 999 to 499, but students still see 999 for an hour until the Redis cache expires.',
    'Keep cached reads fast while making price updates appear within seconds.',
    'After an admin updates a record in the database, users still see outdated cached data. How do you design cache invalidation cleanly?',
    'Explains Cache-Aside, deleting or updating cache keys on write, and keeping a short safety expiry.',
    [
      'Use Cache-Aside: read from Redis first; on a miss, fetch from the database and cache it with an expiry.',
      'Delete or update the Redis key immediately after the admin update commits to the database.',
      'Keep a short fallback expiry, such as 5 to 10 minutes, in case an invalidation call fails.',
      'Always read the final authoritative price directly from the database during checkout.'
    ],
    'This is a cache invalidation problem. With the Cache-Aside pattern, reads check Redis first and load from the database on a miss. Whenever an admin updates a course price, the backend should immediately delete or update that key in Redis after saving to the database instead of waiting an hour. I would also keep a shorter fallback expiry as a safety net and always verify the final price directly from the database at checkout.',
    'Flipkart clears product cache keys as soon as sellers change details and always confirms the real price from the database when placing an order.',
    [
      'Delete or refresh cache keys right after a successful database write.',
      'Always set a reasonable TTL as a backup safety net.',
      'Never trust cached values for final payment amounts at checkout.'
    ],
    ['Cache Invalidation', 'Cache-Aside', 'Redis', 'Data Consistency']
  ),

  // =========================================================================
  // 3. DATABASE AND SQL SCENARIOS (UC-DB-001 to UC-DB-010)
  // =========================================================================
  makeUseCase(
    'UC-DB-001',
    'Database and SQL Scenarios',
    'Duplicate Prevention',
    'Easy',
    'Identifying and Preventing Duplicate Student Registrations',
    'A college database has duplicate student rows with the same email or roll number because validation ran only in browser JavaScript.',
    'Clean up the existing duplicates safely and make sure new duplicates cannot be inserted.',
    'A college application stores student records and has duplicate registrations. How would you identify and prevent duplicate records?',
    'Uses SQL GROUP BY and HAVING to find duplicates, cleans them up, adds a UNIQUE constraint, and handles duplicate errors in the API.',
    [
      'Find duplicates using SQL GROUP BY email and HAVING COUNT(*) greater than 1.',
      'Trim spaces and lowercase emails, merge any linked records to one row, and delete the extra copies.',
      'Add a database UNIQUE constraint on normalized email and roll number.',
      'Catch duplicate key errors in the backend and return HTTP 409 Conflict cleanly.'
    ],
    'First, I would find existing duplicates by grouping on email with GROUP BY and filtering with HAVING COUNT(*) greater than 1. Next, I would clean them safely by merging any linked attendance or grade records onto the main student row before deleting duplicates. Then I would add a UNIQUE constraint on lowercase trimmed email and roll number in the database so concurrent requests cannot insert duplicates. Finally, my backend would catch duplicate key errors and return HTTP 409 Conflict.',
    'University ERP systems normalize emails to lowercase and enforce unique indexes in PostgreSQL or MongoDB instead of relying only on form checks.',
    [
      'Frontend checks alone cannot stop duplicate concurrent requests.',
      'Clean existing duplicates before adding a UNIQUE index.',
      'Trim spaces and lowercase emails before checking uniqueness.'
    ],
    ['GROUP BY HAVING', 'Unique Constraint', 'Data Cleansing', 'HTTP 409']
  ),
  makeUseCase(
    'UC-DB-002',
    'Database and SQL Scenarios',
    'Query Performance & Indexes',
    'Medium',
    'Optimizing a Slow Orders Report Query With Composite Indexes',
    'An orders query filtering by customer ID and status and sorting by created date scans 2 million rows and takes 3.8 seconds.',
    'Make the query run in under 50 ms without slowing down inserts too much.',
    'A reporting query filtering by customer and status and sorting by date takes several seconds on a large table. How do you diagnose and optimize it?',
    'Checks the query plan with EXPLAIN ANALYZE and builds a composite index with equality columns first and sort column last.',
    [
      'Run EXPLAIN ANALYZE to confirm the query is doing a slow full table scan.',
      'Create a composite B-Tree index with equality columns first and the sort column last: customer_id, status, created_at DESC.',
      'Re-run EXPLAIN ANALYZE to verify it now uses an index scan with no extra sorting step.',
      'Avoid adding unnecessary extra indexes that slow down INSERT and UPDATE queries.'
    ],
    'I would start by running EXPLAIN ANALYZE to see if the database is doing a full table scan. Because the query checks equality on customer ID and status and then sorts by created date descending, I would add a composite index on those three columns in that exact order. That lets the database jump straight to the customer paid orders already sorted by date. I would run EXPLAIN ANALYZE again to confirm the speedup and avoid adding extra unused indexes.',
    'Order history pages on Amazon and Uber Eats rely on composite indexes on user ID and created date descending to load quickly from millions of rows.',
    [
      'Always check EXPLAIN output before adding new indexes.',
      'Put equality filter columns before range or sort columns in composite indexes.',
      'Too many indexes add write overhead on inserts and updates.'
    ],
    ['EXPLAIN ANALYZE', 'Composite Index', 'B-Tree', 'Query Tuning']
  ),
  makeUseCase(
    'UC-DB-003',
    'Database and SQL Scenarios',
    'ACID Transactions',
    'Medium',
    'Preventing Partial Money Transfers During Wallet Crashes',
    'In a campus canteen wallet app, 200 rupees was deducted from a student wallet, and then the server crashed before crediting the vendor.',
    'Make sure the debit and credit either both succeed or both cancel together.',
    'How do you prevent money from disappearing if a server crashes halfway between deducting from Account A and crediting Account B?',
    'Uses ACID transactions with BEGIN, COMMIT, ROLLBACK, and a conditional balance check.',
    [
      'Put both the debit and credit updates inside one database transaction.',
      'Check sufficient balance right inside the UPDATE WHERE clause so balances cannot go negative.',
      'If any error or crash happens before COMMIT, roll back the transaction so no money is lost.',
      'Save an immutable ledger entry with an idempotency key to prevent duplicate transfers on retries.'
    ],
    'Both the debit and credit must run inside a single ACID transaction. After starting the transaction, I subtract 200 from Account A only if its balance is at least 200, add a ledger entry, and credit Account B. If everything succeeds, I commit the transaction. If anything fails or the server crashes before commit, the database automatically rolls back Account A so money never disappears.',
    'UPI and banking systems run debit, credit, and ledger logging inside ACID transactions so partial transfers never happen.',
    [
      'Always wrap multi-step money updates inside one transaction.',
      'Check sufficient balance directly inside the SQL WHERE clause.',
      'Keep an append-only ledger table for clear audit history.'
    ],
    ['ACID Transactions', 'Atomicity', 'Rollback', 'Idempotency']
  ),
  makeUseCase(
    'UC-DB-004',
    'Database and SQL Scenarios',
    'N+1 Query Problem',
    'Medium',
    'Fixing 1,001 Database Queries on a Student Submissions Page',
    'Showing 100 student submissions runs 1 query for the list plus 100 extra queries inside a loop to fetch each student name.',
    'Remove the N+1 query pattern and fetch everything in 1 or 2 queries.',
    'A page displaying 100 records takes 101 database round-trips because user details are queried inside a loop. How do you fix the N+1 problem?',
    'Spots queries inside loops and replaces them with JOIN, batched IN queries, or ORM eager loading.',
    [
      'Turn on query logging to spot repeated SELECT queries running inside a loop.',
      'Replace per-row queries with one SQL JOIN or a single batched WHERE id IN query.',
      'If using Mongoose, use populate with select to fetch only needed fields cleanly.',
      'Add a query-count check in tests to catch future N+1 bugs.'
    ],
    'This is the N+1 query problem. Running a database query inside a loop adds a huge amount of network round-trip delay as the list grows. I would fix it by using a single SQL JOIN to fetch submissions and student names together, or by collecting all student IDs and running one batched IN query. In MongoDB with Mongoose, using populate with field selection reduces 101 queries down to 1 or 2.',
    'Django select_related, Rails includes, and GraphQL DataLoader are all built to prevent N+1 database queries on feed and list pages.',
    [
      'Never run database queries inside a loop over query results.',
      'Use a JOIN or one batched IN query instead.',
      'Select only the columns you need when joining tables.'
    ],
    ['N+1 Problem', 'SQL JOIN', 'Eager Loading', 'Query Batching']
  ),
  makeUseCase(
    'UC-DB-005',
    'Database and SQL Scenarios',
    'Normalization vs Denormalization',
    'Medium',
    'Handling Historical Invoice Price Changes Cleanly',
    'When an admin raises a course price from 1,000 to 1,500, old invoices that students already paid suddenly start showing 1,500.',
    'Keep old receipts accurate even when product prices change later.',
    'Updating a product price in your database accidentally changed all old customer invoices too. Why did that happen and how do you fix the schema?',
    'Copies immutable price snapshots onto order items at purchase time instead of always joining live catalog prices.',
    [
      'Understand that reading live products.price via a foreign key changes old invoice displays.',
      'Store snapshot fields like unit_price_at_purchase and title directly in the order_items table.',
      'Keep product_id as a reference for analytics, but treat invoice amounts as read-only snapshots.',
      'Never recalculate paid bills from the current product catalog.'
    ],
    'This happened because old invoices were reading the live price directly from the products table through a foreign key. For financial records, we need an immutable snapshot at purchase time. I would copy the unit price, tax rate, and product title directly into the order_items row when the student pays. That way, future catalog updates never alter past receipts.',
    'Amazon and Razorpay save the exact item price, GST rate, and billing address inside every order record even if the product changes or is deleted later.',
    [
      'Always snapshot prices and tax rates on orders and invoices.',
      'Strict normalization is not ideal when historical values must stay frozen.',
      'Never modify completed order amounts after checkout.'
    ],
    ['Schema Design', 'Denormalization', 'Immutable Snapshots', '3NF Tradeoffs']
  ),
  makeUseCase(
    'UC-DB-006',
    'Database and SQL Scenarios',
    'Deadlock Resolution',
    'Hard',
    'Eliminating Frequent Database Deadlocks Between Concurrent Jobs',
    'Transaction 1 locks Row A and waits for Row B, while Transaction 2 locks Row B and waits for Row A, causing database deadlock errors.',
    'Stop transactions from waiting on each other in a cycle and recover safely if one happens.',
    'Two concurrent backend updates frequently fail with "Deadlock found when trying to get lock". How do you diagnose and prevent database deadlocks?',
    'Checks deadlock logs, enforces consistent lock ordering, keeps transactions short, and retries transient deadlocks.',
    [
      'Check database deadlock logs to see which tables and rows are colliding.',
      'Always lock rows in the same consistent order across all code paths, such as ascending ID order.',
      'Keep transactions short and never make external API calls inside an open transaction.',
      'Add a small bounded retry loop for rare deadlock errors.'
    ],
    'A database deadlock happens when two transactions lock rows in opposite orders and wait for each other forever. My main fix is to enforce a strict lock order so every transaction locks rows in the same sequence, for example always locking the smaller account ID first. I also keep transactions as short as possible and avoid making slow network calls inside them. Proper indexes help too because fewer rows get locked, and a small retry handles any rare leftover deadlocks.',
    'Payment systems sort sender and receiver wallet IDs before locking rows so opposite transfers at the same time cannot deadlock.',
    [
      'Lock resource IDs in the same sorted order everywhere in your code.',
      'Keep slow external API calls outside open database transactions.',
      'Use proper indexes so locks stay limited to specific rows.'
    ],
    ['Database Deadlocks', 'Lock Ordering', 'Row Locking', 'Transaction Scope']
  ),
  makeUseCase(
    'UC-DB-007',
    'Database and SQL Scenarios',
    'Soft Deletes & Referential Integrity',
    'Easy',
    'Retaining Audit History When Students Deactivate Accounts',
    'Hard-deleting a student row with ON DELETE CASCADE accidentally wipes out past placement statistics and test averages.',
    'Allow account deactivation while preserving aggregate reports and audit trails.',
    'Hard-deleting users breaks historical reports and foreign-key logs. How would you design deletion safely?',
    'Uses soft deletes with is_active or deleted_at, filters active records, and handles unique emails properly.',
    [
      'Replace hard DELETE queries with soft delete fields like is_active false or a deleted_at timestamp.',
      'Filter normal queries to show only records where deleted_at is null.',
      'If a user may re-register with the same email, use a partial unique index or anonymize personal fields.',
      'Do not use ON DELETE CASCADE on financial or audit history tables.'
    ],
    'Hard-deleting user rows with cascade rules destroys important historical reports and audit logs. Instead, I would use soft deletes by adding an is_active flag or a deleted_at timestamp. Regular app queries ignore soft-deleted accounts, while past placement and exam counts remain accurate. If privacy rules require removing personal details, I would anonymize the name and email while keeping the statistical records intact.',
    'Learning platforms and SaaS tools archive or soft-delete former accounts so past course pass rates and placement statistics stay accurate.',
    [
      'A plain unique index on email blocks re-signup after soft delete; use a partial unique index.',
      'Avoid cascade deletes on financial, exam, or audit tables.',
      'Anonymize personal data if privacy laws require removing it.'
    ],
    ['Soft Delete', 'Referential Integrity', 'Partial Unique Index', 'Audit Trails']
  ),
  makeUseCase(
    'UC-DB-008',
    'Database and SQL Scenarios',
    'Pagination at Scale',
    'Medium',
    'Fixing Deep Pagination Slowdown (OFFSET 100000)',
    'Scrolling deep into an activity feed gets very slow because OFFSET 100000 LIMIT 20 still scans and skips 100,000 rows.',
    'Keep loading deep pages just as fast as loading page 1.',
    'Why does LIMIT 20 OFFSET 100000 get slow on large tables, and how would you replace it?',
    'Explains why OFFSET scans skipped rows and switches to cursor or keyset pagination.',
    [
      'Remember that OFFSET 100000 still walks through 100,000 rows and discards them.',
      'Use cursor or keyset pagination by filtering WHERE created_at and id are less than the last seen row.',
      'Add a composite index on created_at descending and id descending so each page jumps straight to the spot.',
      'Keep standard page and OFFSET only for smaller lists that need direct page number jumping.'
    ],
    'OFFSET gets slower on deep pages because the database still has to scan and throw away all skipped rows before returning the next 20. For large feeds or logs, I switch to cursor or keyset pagination. The frontend sends the timestamp and ID of the last seen item, and the query asks for rows strictly before that pair. With a matching index on created_at and id, page 5,000 loads as fast as page 1.',
    'X, Slack, and GitHub commit feeds use cursor tokens instead of OFFSET so infinite scrolling stays fast at any depth.',
    [
      'Cursor pagination avoids slow deep offsets and duplicate items on live feeds.',
      'Use a unique ID as a tie-breaker when two rows share the same timestamp.',
      'Standard OFFSET pagination is still fine for small bounded lists with page numbers.'
    ],
    ['Cursor Pagination', 'Keyset Pagination', 'OFFSET Cost', 'B-Tree Seek']
  ),
  makeUseCase(
    'UC-DB-009',
    'Database and SQL Scenarios',
    'Window Functions & Analytics',
    'Medium',
    'Finding Top 3 Scorers Per Engineering Branch in One SQL Query',
    'Placement coordinators want one report listing the top 3 aptitude scorers in every branch such as CSE, ECE, and MECH.',
    'Rank students inside each department in one SQL query without looping in code.',
    'How would you write a single efficient SQL query to retrieve the top 3 students in every department without looping in application code?',
    'Uses a CTE with a window function like DENSE_RANK or ROW_NUMBER partitioned by branch.',
    [
      'Explain that a global ORDER BY score DESC LIMIT 3 only returns 3 students total, not 3 per branch.',
      'Use a CTE with DENSE_RANK or ROW_NUMBER OVER PARTITION BY branch ORDER BY score DESC.',
      'Filter the outer query with WHERE rank is less than or equal to 3.',
      'Know the tie difference: ROW_NUMBER gives strictly 3 rows, while DENSE_RANK includes ties fairly.'
    ],
    'I would solve this in one query using a window function inside a CTE. Inside the CTE, I calculate DENSE_RANK partitioned by branch and ordered by score descending, so the ranking resets for each department. Then the outer query simply selects rows where the rank is 3 or less. I prefer DENSE_RANK over ROW_NUMBER when tied students should share the same rank fairly.',
    'Coding leaderboards and scholarship shortlists use SQL PARTITION BY window functions to compute top performers per category in one pass.',
    [
      'Know how ROW_NUMBER, RANK, and DENSE_RANK handle tied scores.',
      'Window functions keep individual row details, unlike GROUP BY.',
      'CTEs make analytical SQL queries much easier to read.'
    ],
    ['SQL Window Functions', 'PARTITION BY', 'DENSE_RANK', 'CTE']
  ),
  makeUseCase(
    'UC-DB-010',
    'Database and SQL Scenarios',
    'NoSQL vs SQL Modeling',
    'Medium',
    'Choosing Between PostgreSQL and MongoDB for a Resume & Assessment Portal',
    'You are building a portal that stores structured exam scores along with flexible JSON resumes that have different sections.',
    'Choose the right database model and explain the tradeoffs clearly.',
    'How do you decide whether to use a relational database (SQL) or MongoDB for a placement portal storing both exam analytics and custom resumes?',
    'Compares workload needs honestly, balancing joins and ACID transactions against flexible documents and separate collections.',
    [
      'Structured analytics, strict foreign keys, and multi-row transactions generally favor SQL.',
      'Flexible resume layouts fit well in MongoDB documents or in PostgreSQL JSONB columns.',
      'In MongoDB, keep growing lists like exam submissions in a separate referenced collection due to the 16 MB document limit.',
      'Pick based on query patterns, transaction needs, and what the team can maintain well.'
    ],
    'I choose based on data shape and query needs rather than bias. PostgreSQL is great when complex joins, strict relations, and multi-row ACID transactions are central, and its JSONB column handles flexible resumes cleanly too. MongoDB also works very well for JavaScript apps and variable JSON documents. If I use MongoDB, I keep unbounded lists like test submissions in their own indexed collection instead of embedding them inside the user document.',
    'PrepLaunch stores users, aptitude questions, results, and coding submissions in separate indexed MongoDB collections so queries and analytics stay fast.',
    [
      'Choose SQL or NoSQL based on your query and transaction needs.',
      'In MongoDB, never embed ever-growing arrays inside a user document.',
      'Separate referenced collections keep both reads and writes scalable.'
    ],
    ['SQL vs NoSQL', 'Schema Modeling', 'BSON 16MB Limit', 'Data Access Patterns']
  ),

  // =========================================================================
  // 4. OPERATING SYSTEM SCENARIOS (UC-OS-001 to UC-OS-010)
  // =========================================================================
  makeUseCase(
    'UC-OS-001',
    'Operating System Scenarios',
    'Memory Leaks',
    'Medium',
    'Diagnosing a Backend Service Whose RAM Grows Until OOM Kill',
    'A production Node.js or Java service starts at 300 MB RAM, grows steadily over 12 hours to 4 GB, and gets killed by the Linux OOM Killer.',
    'Find what objects are staying in memory forever and fix the leak.',
    'A server starts fine but crashes with an Out-Of-Memory error after running for several hours. How do you find and fix a memory leak?',
    'Checks OOM logs, compares two heap snapshots over time, and looks for unbounded caches or unclosed listeners.',
    [
      'Check system logs or container exit code 137 to confirm the OS killed the process for running out of RAM.',
      'Take two heap snapshots a few hours apart and compare which objects keep growing.',
      'Check common causes like caches with no size limit, unclosed streams, or forgotten event listeners.',
      'Limit in-memory caches with LRU eviction or move cached data into Redis.'
    ],
    'When memory climbs continuously without dropping after garbage collection, that usually means a memory leak. I would first confirm an OOM kill in logs or container exit code 137. Then I would take two heap snapshots spaced apart and compare them to see which arrays, maps, or closures keep growing. Common culprits are unbounded caches, forgotten event listeners, or unclosed connections. Adding a max size or LRU eviction fixes it cleanly.',
    'Node.js services that store user data in a plain global object often leak RAM until Kubernetes kills them; switching to Redis or an LRU cache stabilizes memory.',
    [
      'Container exit code 137 usually indicates an Out-Of-Memory kill.',
      'Compare two heap snapshots over time to spot steadily growing objects.',
      'Every in-memory cache should have a max size or expiry time.'
    ],
    ['Memory Leak', 'Heap Snapshot', 'OOM Killer', 'Garbage Collection']
  ),
  makeUseCase(
    'UC-OS-002',
    'Operating System Scenarios',
    'CPU Spikes & Thread Contention',
    'Medium',
    'Debugging 100% CPU Utilization on One Core',
    'A server container hits 100% CPU on a single core during normal traffic, freezing every user request.',
    'Find the exact function hogging the CPU and keep requests responsive.',
    'One core on your application server jumps to 100% CPU and requests freeze. How do you locate the culprit?',
    'Uses OS tools like top or htop and captures a CPU profile or thread dump to find the exact hot function.',
    [
      'Use top -H or htop to find the exact process or thread using 100% CPU.',
      'Capture a CPU profile, flamegraph, or thread dump to see which function is stuck running.',
      'Look for infinite loops, heavy synchronous work on the main thread, or slow regex backtracking.',
      'Fix the loop or move heavy CPU work to worker threads or background queues.'
    ],
    'I would start with top or htop to find the exact process or thread burning CPU. Next, I would take a short CPU profile or thread dump to see which exact function is stuck at the top. In single-threaded runtimes like Node.js, one tight loop or bad regular expression can block every user request. Fixing that code or moving heavy CPU work into worker threads restores normal speed right away.',
    'Cloudflare once experienced a major outage because a single inefficient regular expression caused 100% CPU usage across web servers.',
    [
      'In Node.js, one heavy synchronous loop freezes every concurrent user.',
      'Thread dumps and flamegraphs pinpoint the slow function quickly.',
      'Check user-facing regular expressions for slow backtracking.'
    ],
    ['CPU Profiling', 'Flamegraph', 'Event Loop Blocking', 'Worker Threads']
  ),
  makeUseCase(
    'UC-OS-003',
    'Operating System Scenarios',
    'Thrashing & Swap Exhaustion',
    'Medium',
    'Server Slows Down 50x Even Though CPU Is Nearly Idle',
    'After running three heavy Python scripts beside a database on an 8 GB VM, even basic SSH commands take 10 seconds while CPU sits at 15%.',
    'Spot disk thrashing caused by running out of physical RAM and stabilize the machine.',
    'A Linux server suddenly becomes sluggish even though CPU utilization is low. What OS condition could cause this and how do you verify it?',
    'Recognizes memory thrashing and excessive swapping using free, vmstat, and iostat.',
    [
      'Run free -h and vmstat 1 to check RAM, swap usage, and heavy swap-in and swap-out activity.',
      'Recognize thrashing: the OS spends its time moving pages between RAM and slow disk.',
      'Lower memory usage by capping worker counts, batch sizes, or database buffers.',
      'Add more RAM or move heavy scripts onto a separate server with memory limits.'
    ],
    'Low CPU usage paired with extreme lag and high disk wait points strongly to memory thrashing. When running programs need more memory than physical RAM can hold, the operating system constantly swaps memory pages to and from the slow disk. I would confirm this with free -h and vmstat 1 by looking at swap activity. To fix it, I would limit memory usage for the Python scripts, reduce the number of workers, or separate the database onto its own machine.',
    'Running a database and heavy machine learning jobs on the same small VM without memory limits often causes severe swap thrashing.',
    [
      'Thrashing causes very slow response times even when CPU usage looks low.',
      'Use vmstat swap-in and swap-out columns to confirm swapping.',
      'Isolate heavy memory workloads with limits or separate instances.'
    ],
    ['Thrashing', 'Virtual Memory', 'Page Faults', 'I/O Wait']
  ),
  makeUseCase(
    'UC-OS-004',
    'Operating System Scenarios',
    'Deadlock in Application Threads',
    'Hard',
    'Fixing Intermittent Freezes in a Multi-Threaded Payment Worker',
    'A Java background worker stops making progress every few days without crashing or printing any error.',
    'Confirm whether threads are deadlocked and change locking so it cannot happen again.',
    'A multi-threaded Java worker periodically hangs completely with zero errors in logs. How would you prove whether it is a deadlock and fix it?',
    'Takes a thread dump with jstack, understands circular wait, and fixes it using lock ordering or timeouts.',
    [
      'Take a thread dump using jstack to find threads stuck in BLOCKED state and check for a deadlock cycle.',
      'Identify which locks are held and waited on in opposite order.',
      'Break circular wait by acquiring locks in one fixed global order or using tryLock with a timeout.',
      'Reduce shared locks by passing work through thread-safe queues.'
    ],
    'I would capture a thread dump using jstack while the worker is frozen, because the JVM clearly lists any deadlocked threads waiting on each other. A deadlock requires four conditions, and the easiest one to break is circular wait. I fix it by locking shared resources in the same fixed order everywhere in the code. Where needed, I also switch to ReentrantLock with tryLock timeouts or use thread-safe queues to avoid nested locks.',
    'Banking batch processors prevent thread deadlocks by ordering lock IDs consistently or using message queues instead of shared mutable state.',
    [
      'jstack quickly shows deadlocked threads in Java applications.',
      'Remember the four conditions: mutual exclusion, hold and wait, no preemption, and circular wait.',
      'Always acquiring locks in a fixed order prevents circular wait.'
    ],
    ['Thread Deadlock', 'jstack', 'Coffman Conditions', 'ReentrantLock']
  ),
  makeUseCase(
    'UC-OS-005',
    'Operating System Scenarios',
    'Zombie Processes & File Descriptors',
    'Medium',
    'API Fails With "EMFILE: Too Many Open Files" After Uptime',
    'A grading worker that runs C++ compilers crashes after 500 submissions with too many open files and leaves defunct zombie processes behind.',
    'Stop leaking file handles and properly clean up finished child processes.',
    'A backend service spawning child processes starts failing with "Too many open files" or accumulates zombie processes. Why does this happen and how do you fix it?',
    'Knows open files include sockets and pipes, closes them in finally blocks, and reaps child processes.',
    [
      'Check open file handles with lsof and verify the process limit using ulimit -n.',
      'Close every file, socket, and pipe inside finally or try-with-resources blocks even when errors happen.',
      'Make sure the parent process waits for and reaps exited child processes so zombies are cleared.',
      'Run untrusted compilers inside temporary containers with strict limits and automatic cleanup.'
    ],
    'On Linux, every open file, network socket, and child pipe uses a file descriptor from a fixed per-process limit. If streams or temp files are not closed in finally blocks when a compile fails, they leak until the server throws EMFILE. Zombie processes stay in the process table until the parent calls wait or handles their exit cleanly. Closing resources on every path and reaping child processes prevents both issues.',
    'Online judges like Codeforces compile code inside short-lived Docker containers with strict file and process limits so nothing leaks onto the host.',
    [
      'Sockets and pipes count toward the open file descriptor limit on Linux.',
      'Always close files and streams in finally blocks, even on failure paths.',
      'Zombie processes remain until their parent reads their exit status.'
    ],
    ['File Descriptors', 'EMFILE', 'Zombie Processes', 'Resource Cleanup']
  ),
  makeUseCase(
    'UC-OS-006',
    'Operating System Scenarios',
    'Context Switching Overhead',
    'Medium',
    'Why Launching 500 Threads Made a File Processor Slower Than 16 Threads',
    'A student sets a thread pool size of 500 on an 8-core server to speed up PDF indexing, but speed actually drops by half.',
    'Explain why too many threads slow down CPU-heavy work and choose a good pool size.',
    'Someone increased a worker pool from 16 threads to 500 threads on an 8-core machine, and throughput got worse. Why?',
    'Explains context-switching overhead and CPU cache misses, and sizes pools to match core count for CPU-bound work.',
    [
      'An 8-core CPU can only run 8 threads at the exact same moment, so 500 threads keep switching constantly.',
      'Every context switch wastes time saving registers and clears hot L1 and L2 CPU caches.',
      'For CPU-heavy jobs, keep the pool size close to the number of CPU cores.',
      'For I/O-heavy jobs, use async non-blocking I/O or a carefully bounded larger pool.'
    ],
    'An 8-core CPU can run only 8 threads at the same instant, so 500 active threads force the OS to constantly pause and switch between them. Each context switch wastes CPU time saving and loading thread state and causes more CPU cache misses. For CPU-heavy work like PDF parsing, keeping the pool near 8 to 10 threads avoids that wasted work and finishes faster.',
    'Nginx and Node.js handle thousands of simultaneous network connections with just a few worker processes to avoid heavy thread switching.',
    [
      'Adding more threads than CPU cores does not add more CPU power.',
      'CPU cache misses after context switches slow programs down significantly.',
      'Match thread pool size to whether the job is CPU-bound or I/O-bound.'
    ],
    ['Context Switching', 'Thread Pool Sizing', 'CPU Cache', 'Concurrency']
  ),
  makeUseCase(
    'UC-OS-007',
    'Operating System Scenarios',
    'Disk Full & Log Rotation',
    'Easy',
    'Server Crashes Because Unrotated Debug Logs Filled Root Disk',
    'The app and database stop writing data even though CPU and RAM look normal; the root disk is 100% full because of a 90 GB log file.',
    'Free disk space safely without breaking the running server and stop logs from filling the disk again.',
    'Your database crashes because a server log file consumed 100% of disk space, and simply running rm app.log did not free space immediately. Why, and how do you fix it?',
    'Explains why deleted open files keep holding disk space, uses truncate, and sets up logrotate.',
    [
      'Check disk usage with df -h and locate deleted-but-still-open files using lsof +L1.',
      'Running rm removes the filename, but disk space stays used until the running app closes the file.',
      'Free the space right away by truncating the log file to zero bytes or signalling the app to reopen logs.',
      'Set up logrotate with compression and retention limits so logs never fill the disk again.'
    ],
    'In Linux, running rm only deletes the filename link. If the running server still holds that log file open, the OS keeps the actual disk blocks until the process closes it or restarts. To free space safely right away, I would truncate the file to zero size instead of deleting it. To stop this from happening again, I would enable logrotate to compress old logs and delete them after a few days.',
    'Docker limits container stdout log sizes with max-size and max-file settings so logs cannot fill up a production server disk.',
    [
      'Deleting an open log file does not free disk space until the app closes it.',
      'Truncate the file or reload the app instead of just running rm.',
      'Always configure automatic log rotation and retention limits.'
    ],
    ['Linux Inodes', 'Log Rotation', 'Open File Handles', 'Disk Management']
  ),
  makeUseCase(
    'UC-OS-008',
    'Operating System Scenarios',
    'Process Isolation & Security',
    'Hard',
    'Why Executing Student Code With Node exec() Is Dangerous',
    'A developer suggests running student C and Python submissions directly on the main web server using exec with a 5-second timeout.',
    'Explain why running untrusted code on the main server is risky and design safe isolation.',
    'Why should you never execute untrusted user code using eval() or exec() directly on your application server, and how would you isolate it?',
    'Explains credential theft, fork bombs, and file access risks, and isolates execution in containers or Judge0.',
    [
      'Untrusted code could read .env secrets, delete app files, open network connections, or run a fork bomb.',
      'A 5-second timeout cannot stop a script from stealing secrets in 50 milliseconds.',
      'Run student code inside an isolated sandbox like Judge0 or Docker with no network, non-root user, and CPU/RAM limits.',
      'If the sandbox is down, return HTTP 503 instead of ever running code locally.'
    ],
    'Running user code with exec shares your server permissions, files, network, and environment variables. A tiny script can read your database password from .env or launch a fork bomb in milliseconds, long before a 5-second timeout triggers. The safe way is to run untrusted code in an isolated sandbox like Judge0 or a locked-down Docker container with no network access, strict CPU and memory limits, and a non-root user. If the sandbox is offline, I return HTTP 503 rather than falling back to local execution.',
    'Platforms like LeetCode and HackerRank run user submissions inside isolated Linux containers with no network access so backend servers stay protected.',
    [
      'Never fall back to local exec if your sandbox service goes down.',
      'Timeouts alone do not stop instant file or secret theft.',
      'Use containers with cgroups and disabled networking for real isolation.'
    ],
    ['OS Sandboxing', 'cgroups & Namespaces', 'Remote Code Execution', 'Judge0']
  ),
  makeUseCase(
    'UC-OS-009',
    'Operating System Scenarios',
    'Scheduling & Priority Inversion',
    'Medium',
    'Avoiding Starvation in Background Export vs Interactive API Queues',
    'When 50 students request heavy PDF resume exports at once, fast tasks like login emails sit behind them in the same queue and wait 25 seconds.',
    'Keep quick user-facing tasks fast without starving heavy background exports.',
    'Heavy PDF generation jobs share the same queue as urgent login notifications, causing interactive operations to stall. How do you schedule them fairly?',
    'Splits jobs into separate priority queues with dedicated workers and ensures slow jobs still get a turn.',
    [
      'Separate heavy batch tasks like PDF exports from fast urgent tasks like OTP and password-reset emails.',
      'Assign dedicated workers or priority levels so quick tasks run immediately.',
      'Reserve a small share of capacity or use aging so bulk jobs still make steady progress.',
      'Monitor queue length and wait time for each queue separately.'
    ],
    'Putting slow exports and urgent OTP emails in one FIFO queue causes head-of-line blocking, just like the convoy effect in FCFS CPU scheduling. I would split them into separate queues: one high-priority queue for fast interactive tasks and one batch queue for heavy exports. By dedicating separate workers or weighted capacity to each queue, logins stay instant while PDF exports still finish steadily without starving.',
    'Linux scheduling and job tools like BullMQ use priority queues so bulk report exports do not delay urgent login OTP messages.',
    [
      'Do not mix slow batch jobs and urgent interactive tasks in one FIFO queue.',
      'This mirrors the convoy effect from First-Come First-Served CPU scheduling.',
      'Reserve capacity or use aging so low-priority jobs do not starve.'
    ],
    ['Priority Scheduling', 'Convoy Effect', 'Starvation & Aging', 'Queue Isolation']
  ),
  makeUseCase(
    'UC-OS-010',
    'Operating System Scenarios',
    'Graceful Shutdown',
    'Medium',
    'Preventing Dropped Requests During Rolling Server Restarts',
    'Every time a new backend version deploys, active API requests fail with 502 Bad Gateway.',
    'Shut down the old server cleanly so in-flight requests finish before the process stops.',
    'Active user requests drop with 502 errors whenever your server restarts for deployments. How do you implement graceful shutdown in Node.js/Linux?',
    'Listens for SIGTERM, stops taking new traffic, finishes active requests, closes DB connections, and sets a max timeout.',
    [
      'Listen for SIGTERM and SIGINT signals sent before a container or process restarts.',
      'Stop accepting new connections with server.close while letting active requests complete.',
      'After active requests finish, close database and Redis connections cleanly and exit with code 0.',
      'Add a fallback timeout like 15 seconds to force exit if a request gets stuck.'
    ],
    'Abruptly killing a server cuts off open requests mid-way, which causes 502 errors for users. To implement graceful shutdown, I listen for the SIGTERM signal, stop accepting new incoming connections using server.close, and let in-flight requests finish cleanly. Once they are done, I close MongoDB and Redis connections and exit with code 0. I also add a 15-second safety timer so a stuck socket cannot hang the shutdown forever.',
    'Kubernetes sends SIGTERM before stopping a pod and gives it a grace period to finish active requests before shutting down.',
    [
      'Always handle SIGTERM instead of relying on abrupt termination.',
      'Finish active HTTP requests before closing database connections.',
      'Update health checks to draining status while shutting down.'
    ],
    ['SIGTERM', 'Graceful Shutdown', 'Connection Draining', 'Signals']
  ),

  // =========================================================================
  // 5. COMPUTER NETWORKS SCENARIOS (UC-CN-001 to UC-CN-010)
  // =========================================================================
  makeUseCase(
    'UC-CN-001',
    'Computer Networks Scenarios',
    'TLS & HTTPS Security',
    'Easy',
    'Fixing Mixed Content & Certificate Warnings on a Newly Hosted Portal',
    'After moving a student portal to HTTPS, Chrome blocks login requests with Mixed Content and expired certificate warnings.',
    'Fix TLS certificate issues and keep all browser-to-server traffic encrypted over HTTPS.',
    'Your frontend uses HTTPS, but browser requests to http://api.example.com are blocked with "Mixed Content" errors. Why does this happen and how do you fix it?',
    'Explains why browsers block HTTP calls from HTTPS pages, sets up valid TLS on the proxy, and enables HSTS.',
    [
      'Browsers block plain HTTP calls from an HTTPS page because attackers could read or tamper with tokens.',
      'Configure a valid auto-renewing TLS certificate on a reverse proxy like Nginx or Cloudflare.',
      'Update all frontend API base URLs to use https or a same-origin /api path.',
      'Redirect HTTP traffic to HTTPS and turn on the Strict-Transport-Security header.'
    ],
    'Browsers block plain HTTP calls from an HTTPS website because sending login tokens over unencrypted HTTP exposes users to interception. To fix this, I set up a valid auto-renewing SSL certificate on the API reverse proxy, such as Nginx with Let’s Encrypt. Then I update the frontend to call the API over HTTPS or through a same-origin path. Finally, I redirect all HTTP requests to HTTPS and enable HSTS headers.',
    'Most web platforms terminate HTTPS at Nginx or Cloudflare so every user browser always connects over an encrypted channel.',
    [
      'Never call plain HTTP APIs from an HTTPS frontend.',
      'Automate TLS certificate renewal so certificates do not expire.',
      'Use HTTP-to-HTTPS redirects and HSTS to block downgrades.'
    ],
    ['HTTPS & TLS', 'Mixed Content', 'Reverse Proxy', 'HSTS']
  ),
  makeUseCase(
    'UC-CN-002',
    'Computer Networks Scenarios',
    'CORS & Browser Preflight',
    'Easy',
    'Resolving CORS Blocked Errors Between localhost:8080 and localhost:5000',
    'A frontend running on localhost:8080 gets blocked by Chrome when sending JSON POST requests with an Authorization header to localhost:5000.',
    'Allow trusted cross-origin frontend requests safely without opening wildcard access in production.',
    'Why does a POST API request with an Authorization header work in Postman yet get blocked by the browser with a CORS error?',
    'Explains Same-Origin Policy, OPTIONS preflight checks, and configuring an explicit origin allowlist.',
    [
      'Browsers enforce the Same-Origin Policy where protocol, host, and port must match; Postman does not.',
      'JSON and Authorization headers make the browser send an OPTIONS preflight request first.',
      'Configure backend CORS middleware to allow only trusted frontend origins rather than a wildcard with credentials.',
      'Allow Content-Type and Authorization headers and reply cleanly to OPTIONS requests.'
    ],
    'Postman ignores browser security rules, while Chrome treats port 8080 and port 5000 as two different origins. Because the request uses JSON and an Authorization header, the browser first sends an OPTIONS preflight check to ask the backend for permission. To fix this, I configure the backend CORS middleware to allow the specific frontend origin, required HTTP methods, and the Authorization header. In production, I always use an explicit allowlist instead of wildcard star.',
    'Web apps hosted on app.company.com calling api.company.com whitelist only their own frontend domains in backend CORS settings.',
    [
      'Different ports count as different origins in the browser.',
      'Headers like Authorization trigger an OPTIONS preflight check first.',
      'Use an explicit origin allowlist instead of wildcard star in production.'
    ],
    ['CORS', 'Same-Origin Policy', 'Preflight OPTIONS', 'HTTP Headers']
  ),
  makeUseCase(
    'UC-CN-003',
    'Computer Networks Scenarios',
    'DNS Troubleshooting',
    'Easy',
    'Diagnosing Why a Custom Domain Fails Only on Some Campus Networks',
    'After pointing a domain to a new server IP, mobile data users see the new site while campus Wi-Fi users still reach the old server.',
    'Explain why DNS changes reach users at different times and make future switches faster.',
    'You updated your domain DNS A-record to a new server IP, yet half your users still reach the old server hours later. Why?',
    'Explains DNS resolver caching, TTL expiry, and checking with dig or nslookup.',
    [
      'ISPs, campus routers, and browsers cache the old IP address until its TTL expires.',
      'Compare results using dig or nslookup against 8.8.8.8 and the local network DNS.',
      'Before planned server moves, lower the DNS TTL to 60 or 300 seconds a day earlier.',
      'Keep the old server forwarding traffic or showing a notice until the old TTL expires.'
    ],
    'This happens because DNS resolvers cache the old IP address until its TTL, or Time To Live, runs out. If the old TTL was 24 hours, some campus Wi-Fi users can still hit the old server for up to a day while mobile users get the new IP right away. I would verify both answers using dig or nslookup against public DNS like 8.8.8.8 and the local resolver. Before future migrations, I lower the TTL to 60 seconds a day ahead so the switch happens within minutes.',
    'Cloud teams lower Route53 or Cloudflare DNS TTL values to 60 seconds before server cutovers so users move over quickly.',
    [
      'Slow DNS updates are caused by cached TTLs, not slow internet.',
      'Use dig or nslookup against different resolvers to confirm stale caches.',
      'Lower DNS TTL 24 hours before a planned IP change.'
    ],
    ['DNS Caching', 'TTL', 'A-Record', 'dig / nslookup']
  ),
  makeUseCase(
    'UC-CN-004',
    'Computer Networks Scenarios',
    'High Network Latency & TCP/HTTP',
    'Medium',
    'Reducing Page Load Time for Remote Students Over High-Latency Links',
    'Students on rural mobile networks with 250 ms latency wait 6 seconds for a dashboard because it fires 40 sequential HTTP requests.',
    'Cut down network round trips and make pages load quickly even on slow connections.',
    'A site feels instantaneous on campus LAN (2 ms ping) but takes 6+ seconds on 250 ms mobile networks. What network bottlenecks cause this and how do you fix them?',
    'Links high round-trip latency and handshakes to HTTP/2 multiplexing, compression, and CDN caching.',
    [
      'Explain that each extra sequential request and handshake adds another 250 ms round trip.',
      'Turn on HTTP/2 or HTTP/3 multiplexing so many files load in parallel over one connection.',
      'Enable Gzip or Brotli compression and bundle scripts to send smaller payloads.',
      'Serve static files from nearby CDN edge servers to shorten travel distance.'
    ],
    'On high-latency mobile networks, every serial request and extra TCP or TLS handshake adds another 250 milliseconds of waiting, which quickly turns into several seconds. Turning on HTTP/2 lets the browser load dozens of files at the same time over a single reused connection. Enabling Brotli compression shrinks text files by more than half. Placing static assets on a nearby CDN also cuts physical round-trip time drastically.',
    'Video and learning platforms like YouTube and Coursera use HTTP/2, HTTP/3, and regional CDNs so pages load fast far from the main server.',
    [
      'High latency hurts many sequential small requests more than one medium file.',
      'HTTP/2 multiplexing lets files transfer in parallel on one connection.',
      'Brotli or Gzip compression cuts JS and CSS download sizes sharply.'
    ],
    ['RTT Latency', 'HTTP/2 Multiplexing', 'TLS Handshake', 'Brotli & CDN']
  ),
  makeUseCase(
    'UC-CN-005',
    'Computer Networks Scenarios',
    'Real-Time Updates: WebSockets vs Polling',
    'Medium',
    'Stopping Server Overload From 2,000 Browsers Polling Every Second',
    'A live coding leaderboard calls the API every single second from 2,000 open tabs, causing 2,000 requests per second even when scores do not change.',
    'Replace wasteful constant polling with an efficient update method.',
    'Two thousand open student tabs polling an API every second are overwhelming your server. What better networking patterns would you use?',
    'Compares short polling with Server-Sent Events, WebSockets, caching, and pausing hidden tabs.',
    [
      'Short polling wastes bandwidth and database queries when nothing has changed.',
      'Use Server-Sent Events for simple one-way live updates from server to browser.',
      'Use WebSockets when both sides need two-way messaging, like chat.',
      'If polling is kept, widen the interval, pause when the tab is hidden, and use ETag caching.'
    ],
    'Calling the server every second wastes CPU and database queries whenever no scores have changed. For a one-way live leaderboard, I would switch to Server-Sent Events over standard HTTP so the server pushes updates only when someone submits a new score. For two-way apps like live chat, WebSockets are the better fit. As a quick win with polling, I would cache the leaderboard in Redis for a few seconds and pause requests when the browser tab is hidden.',
    'Live scoreboards use Server-Sent Events or WebSockets with Redis Pub/Sub to push updates to huge audiences with very low overhead.',
    [
      'Use SSE for one-way server updates and WebSockets for two-way chat.',
      'Pause background polling timers when a browser tab is not visible.',
      'Use ETag and 304 Not Modified to avoid resending unchanged data.'
    ],
    ['WebSockets', 'Server-Sent Events', 'HTTP Polling', 'ETag']
  ),
  makeUseCase(
    'UC-CN-006',
    'Computer Networks Scenarios',
    'Load Balancers & Real Client IP',
    'Medium',
    'Fixing Rate Limiter That Blocks Every User Together Behind Nginx',
    'After placing an Express API behind Nginx, one student hitting the rate limit causes every single student to get blocked with HTTP 429.',
    'Read the real client IP safely behind a reverse proxy.',
    'After deploying behind Nginx or a cloud Load Balancer, rate limiting blocks everyone whenever one user hits the limit. Why did this happen?',
    'Understands that the proxy replaces the direct TCP IP, and uses X-Forwarded-For with trust proxy.',
    [
      'Behind Nginx, every connection to Express comes from the proxy IP, so all users look like the same client.',
      'Have Nginx pass the client address in the X-Forwarded-For or X-Real-IP header.',
      'Enable trust proxy in Express with the exact hop count, such as 1, instead of blindly trusting all headers.',
      'Check logs to confirm distinct student IPs are now recorded.'
    ],
    'When you put Express behind Nginx, the direct TCP connection comes from the proxy IP instead of the student device. That makes the rate limiter think all students share one IP address and block everyone together. To fix it, Nginx must forward the real IP in the X-Forwarded-For header, and Express should enable trust proxy with the exact number of trusted proxy hops. That lets rate limiters track each real user safely without allowing fake spoofed headers.',
    'Express and Django apps running behind AWS Load Balancers, Cloudflare, or Nginx always configure trust proxy so logs and rate limits see real IPs.',
    [
      'Set trust proxy to match your exact number of proxy hops.',
      'Never blindly trust raw X-Forwarded-For headers from unknown clients.',
      'Always test rate limiting behind the real proxy in staging.'
    ],
    ['Reverse Proxy', 'X-Forwarded-For', 'trust proxy', 'Rate Limiting']
  ),
  makeUseCase(
    'UC-CN-007',
    'Computer Networks Scenarios',
    'REST Timeouts & Keep-Alive',
    'Medium',
    'Diagnosing Intermittent 504 Gateway Timeout From Reverse Proxy',
    'A CSV report export takes 75 seconds, so Nginx stops waiting at 60 seconds and returns 504 Gateway Timeout even though the backend finishes later.',
    'Handle slow exports properly without leaving HTTP connections open for minutes.',
    'Users receive 504 Gateway Timeout after 60 seconds on a heavy report download, even though the backend eventually completes the work. How do you fix this cleanly?',
    'Knows the difference between 502 and 504, avoids blindly extending long timeouts, and uses an async job pattern.',
    [
      'Understand that 502 means the upstream crashed, while 504 means it took too long past the proxy timeout.',
      'Avoid raising HTTP timeouts to several minutes because that ties up server connections.',
      'Turn slow exports into an async job that returns HTTP 202 with a job ID right away.',
      'Let the frontend check job status and download the file when ready, while also optimizing the query.'
    ],
    'Nginx gives up after 60 seconds by default and returns 504 Gateway Timeout when the backend is still working. Raising the timeout to 5 minutes is risky because it holds open connections and can stall the server. Instead, I convert long exports into a background job that immediately responds with HTTP 202 Accepted and a job ID. The frontend checks the status lightly and shows a download link as soon as the CSV finishes, while I also optimize the underlying query.',
    'Stripe and Salesforce build large CSV exports in the background and give you a download link once processing is done.',
    [
      'Remember the difference: 502 is upstream failure, 503 is unavailable, 504 is timeout.',
      'Keep HTTP requests short and run multi-minute tasks as background jobs.',
      'Check that proxy, load balancer, and backend timeouts work well together.'
    ],
    ['HTTP 504 Timeout', 'Async Job Pattern', 'HTTP 202 Accepted', 'Nginx']
  ),
  makeUseCase(
    'UC-CN-008',
    'Computer Networks Scenarios',
    'REST Caching & Bandwidth Savings',
    'Easy',
    'Saving Mobile Bandwidth on Large Static Company Profiles',
    'Students reopen the Companies Prep page often and re-download the exact same 200 KB JSON file every single time.',
    'Use HTTP caching headers to skip duplicate downloads while still delivering updates.',
    'How can you use HTTP caching headers so browsers do not re-download unchanged JSON/CSS files repeatedly while still picking up updates?',
    'Explains Cache-Control with immutable hashed files and ETag with 304 Not Modified for changeable API data.',
    [
      'For static JS and CSS files with hashes in their names, set a long Cache-Control max-age with immutable.',
      'For changeable JSON responses, send an ETag header along with Cache-Control no-cache so browsers revalidate.',
      'When data has not changed, the server replies with a tiny 304 Not Modified and no body.',
      'Never set long public caching on private user data or unhashed HTML files.'
    ],
    'For JS and CSS files that include a content hash in the filename, I set a long Cache-Control max-age with immutable so browsers cache them safely for a year. For changeable JSON like company guides, I return an ETag header with Cache-Control no-cache. On the next visit, the browser asks if anything changed using If-None-Match, and if not, the server returns an empty 304 Not Modified response. That saves bandwidth while keeping content up to date.',
    'GitHub API and major CDNs use ETag and 304 Not Modified responses to cut down data usage and server load.',
    [
      'Cache-Control no-cache means check with the server before reusing, not skip caching.',
      'Never mark private logged-in API responses as public cacheable.',
      'Hashed filenames let you safely cache static bundles for a long time.'
    ],
    ['HTTP Caching', 'ETag', '304 Not Modified', 'Cache-Control']
  ),
  makeUseCase(
    'UC-CN-009',
    'Computer Networks Scenarios',
    'Packet Loss & TCP vs UDP',
    'Easy',
    'Why Live Proctored Video Switched From TCP Streaming to UDP/WebRTC',
    'A mock interview video tool streamed frames over TCP and froze for 4 seconds whenever a student lost just 2% of Wi-Fi packets.',
    'Explain why TCP pauses live video and why UDP with WebRTC handles it better.',
    'Why does real-time video calling use UDP/WebRTC instead of standard TCP even though UDP does not guarantee delivery?',
    'Compares TCP ordered reliability and head-of-line blocking against low-latency UDP for live calls.',
    [
      'TCP waits for every lost packet to be resent before delivering newer data, causing head-of-line blocking.',
      'In a live video call, waiting 2 seconds for an old missing frame creates annoying freezes.',
      'UDP sends new frames right away without waiting for lost ones, and WebRTC adjusts bitrate as needed.',
      'Keep using TCP and HTTPS for chat messages, file uploads, and exam submissions.'
    ],
    'TCP focuses on exact ordered delivery, so if one Wi-Fi packet drops, TCP holds back all newer video frames until that missing packet is resent. That causes long freezes during a live call. Live audio and video care more about low delay than recovering an old frame, so WebRTC streams over UDP and moves on immediately. Meanwhile, login, chat, and file transfers still use TCP because every byte must arrive correctly.',
    'Zoom, Google Meet, and fast multiplayer games send live media over UDP while keeping login, chat, and billing over TCP.',
    [
      'Live video prefers low latency over resending every dropped packet.',
      'TCP head-of-line blocking makes newer frames wait behind a lost packet.',
      'Pick TCP or UDP based on whether accuracy or low delay matters more.'
    ],
    ['TCP vs UDP', 'WebRTC', 'Head-of-Line Blocking', 'Real-Time Streaming']
  ),
  makeUseCase(
    'UC-CN-010',
    'Computer Networks Scenarios',
    'WebSocket Connection Drops',
    'Medium',
    'Detecting Dead Clients on Wi-Fi Drops Without Clean Disconnects',
    'Students close their laptop lids during a live quiz; the server never receives a disconnect signal, leaving thousands of dead sockets in memory.',
    'Detect silent disconnects quickly and reconnect cleanly when users come back online.',
    'When mobile users switch networks or close their laptop, the server does not receive a clean disconnect packet. How do you detect and clean up dead connections?',
    'Uses application-level ping and pong heartbeats, idle timeouts, and reconnect with backoff.',
    [
      'Silent Wi-Fi drops leave TCP connections half-open because no disconnect packet arrives.',
      'Send a lightweight ping message every 25 to 30 seconds and expect a pong reply within a few seconds.',
      'If 2 heartbeats fail in a row, close the socket and free its memory.',
      'Let clients reconnect automatically with growing random delays and sync missed updates.'
    ],
    'When a laptop closes or Wi-Fi drops silently, the server often never receives a TCP FIN packet, leaving dead sockets using up memory. To detect them quickly, I add application-level ping and pong heartbeats every 25 to 30 seconds. If a client misses two replies in a row, the server closes the connection and frees its resources. When the student reconnects, the client retries using exponential backoff with small random jitter.',
    'WhatsApp Web and Socket.IO send regular ping and pong heartbeat packets so dropped mobile connections are cleaned up quickly.',
    [
      'Default TCP keepalive waits too long, so use app-level heartbeats.',
      'Add random jitter to reconnect delays so everyone does not reconnect at once.',
      'Always clean up listeners and session state when a socket closes.'
    ],
    ['Heartbeats Ping/Pong', 'Half-Open Sockets', 'WebSockets', 'Exponential Backoff']
  )
];
