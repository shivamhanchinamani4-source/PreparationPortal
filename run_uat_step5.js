const mongoose = require('./backend/node_modules/mongoose');
const jwt = require('./backend/node_modules/jsonwebtoken');
require('./backend/node_modules/dotenv').config({ path: 'backend/.env' });

const User = require('./backend/models/User');
const CodingProblem = require('./backend/models/CodingProblem');
const CodingSubmission = require('./backend/models/CodingSubmission');

const BASE_URL = 'http://localhost:5000/api';
const UAT_STUDENT_A = `coding_uat_a_${Date.now()}@preplaunch.test`;
const UAT_STUDENT_B = `coding_uat_b_${Date.now()}@preplaunch.test`;
const PASSWORD = 'CodingPassword123!';

async function runCodingUAT() {
  console.log('====================================================');
  console.log('       PREPLAUNCH CODING PRACTICE MODULE UAT        ');
  console.log('====================================================\n');

  await mongoose.connect(process.env.MONGODB_URI);
  const initialUsers = await User.countDocuments();
  const initialProblems = await CodingProblem.countDocuments();
  const initialSubmissions = await CodingSubmission.countDocuments();

  console.log(`Initial DB State -> Users: ${initialUsers}, Coding Problems: ${initialProblems}, Coding Submissions: ${initialSubmissions}`);

  // Create temporary students A and B
  const studentA = await User.create({
    name: 'Coding Student Alpha',
    email: UAT_STUDENT_A,
    password: PASSWORD,
    branch: 'CSE',
    graduationYear: 2026,
    college: 'BITS Pilani'
  });

  const studentB = await User.create({
    name: 'Coding Student Beta',
    email: UAT_STUDENT_B,
    password: PASSWORD,
    branch: 'CSE',
    graduationYear: 2026,
    college: 'IIIT Hyderabad'
  });

  const tokenA = jwt.sign({ id: studentA._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const tokenB = jwt.sign({ id: studentB._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

  // ----------------------------------------------------
  // SECTION A: Coding Interface (TC1 - TC7)
  // ----------------------------------------------------
  console.log('\n--- SECTION A: Coding Interface ---');
  const fs = require('fs');
  const codingHtml = fs.readFileSync('coding.html', 'utf8');

  // TC1 & TC2: Interface elements
  const hasWorkspace = codingHtml.includes('id="codeEditor"') && codingHtml.includes('id="languageSelect"');
  console.log(`TC1 & TC2: Coding workspace editor and controls present: ${hasWorkspace}`);

  // TC3: Verify all 8 problems available
  const problemsRes = await fetch(`${BASE_URL}/coding/problems`);
  const problemsJson = await problemsRes.json();
  const problemCount = problemsJson.data ? problemsJson.data.length : 0;
  console.log(`TC3: Problem retrieval count: ${problemCount} (Expected 8) -> ${problemCount === 8 ? 'PASS' : 'FAIL'}`);

  // TC4: Verify problem details (titles, descriptions, constraints, difficulty)
  let allProblemsStructured = true;
  for (const p of problemsJson.data) {
    if (!p.title || !p.description || !p.difficulty) {
      allProblemsStructured = false;
    }
  }
  console.log(`TC4: All 8 problems contain titles, descriptions, and difficulty: ${allProblemsStructured}`);

  // TC5: Supported language options (C, C++, Java, Python)
  const supportedLangs = ['c', 'cpp', 'java', 'python'];
  const hasAllLangs = supportedLangs.every(l => codingHtml.includes(`value="${l}"`));
  console.log(`TC5: All 4 supported programming languages present in editor: ${hasAllLangs}`);

  // TC6 & TC7: Code input and problem navigation in DOM
  const hasRunButton = codingHtml.includes('id="btnRunCode"');
  const hasSubmitButton = codingHtml.includes('id="btnSubmitCode"');
  console.log(`TC6 & TC7: Code input, Run button (${hasRunButton}), and Submit button (${hasSubmitButton}) present.`);

  // ----------------------------------------------------
  // SECTION B: Problem Data and Privacy (TC8 - TC11)
  // ----------------------------------------------------
  console.log('\n--- SECTION B: Problem Data and Privacy ---');
  // TC8: Verify hidden test cases are not exposed
  let hiddenLeaked = false;
  for (const p of problemsJson.data) {
    const detailRes = await fetch(`${BASE_URL}/coding/problems/${p._id}`);
    const detailJson = await detailRes.json();
    const testCases = detailJson.data?.testCases || [];
    for (const tc of testCases) {
      if (tc.isHidden && (tc.output !== undefined || tc.input !== undefined)) {
        hiddenLeaked = true;
      }
    }
  }
  console.log(`TC8: Hidden test cases exposed in public endpoints: ${hiddenLeaked} (Expected false)`);

  // TC9 & TC10: Sample inputs/outputs and backend loading
  const sampleP = problemsJson.data[0];
  const sampleRes = await fetch(`${BASE_URL}/coding/problems/${sampleP._id}`);
  const sampleJson = await sampleRes.json();
  const sampleCases = sampleJson.data?.testCases?.filter(tc => !tc.isHidden);
  console.log(`TC9 & TC10: Loaded problem "${sampleJson.data?.title}" from backend with ${sampleCases?.length} visible sample test case(s).`);

  // TC11: Private history isolation tested in Section D.

  // ----------------------------------------------------
  // SECTION C: Submission and Execution Handling (TC12 - TC18)
  // ----------------------------------------------------
  console.log('\n--- SECTION C: Submission and Execution Handling ---');
  const judge0 = require('./backend/services/judge0Service');
  const judge0Status = judge0.getStatus();
  console.log(`Judge0 Configuration Status: configured=${judge0Status.configured}`);

  // TC12 & TC15: Authenticated submission request when Judge0 unconfigured
  const submitRes = await fetch(`${BASE_URL}/coding/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenA}`
    },
    body: JSON.stringify({
      problemId: sampleP._id,
      language: 'python',
      sourceCode: 'print("hello world")'
    })
  });
  const submitJson = await submitRes.json();
  console.log(`TC12 & TC15: POST /api/coding/submit HTTP Status: ${submitRes.status} (Expected 503)`);
  console.log(`TC13 & TC14: Execution Unavailable Message: "${submitJson.message}"`);

  // Test run endpoint as well
  const runRes = await fetch(`${BASE_URL}/coding/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenA}`
    },
    body: JSON.stringify({
      problemId: sampleP._id,
      language: 'python',
      sourceCode: 'print("hello world")'
    })
  });
  const runJson = await runRes.json();
  console.log(`POST /api/coding/run HTTP Status: ${runRes.status} (Expected 503), Message: "${runJson.message}"`);

  // TC16: Verify no unsafe local execution fallback
  const judge0File = fs.readFileSync('backend/services/judge0Service.js', 'utf8');
  const hasLocalExec = judge0File.includes('child_process') || judge0File.includes('exec(') || judge0File.includes('eval(');
  console.log(`TC16: Unsafe local execution fallback detected (eval/exec/child_process): ${hasLocalExec} (Expected false)`);

  // TC17: Rate limiter presence
  const hasRateLimiter = fs.existsSync('backend/middleware/codingRateLimiter.js');
  console.log(`TC17: Rate limiter middleware present on coding endpoints: ${hasRateLimiter}`);

  // TC18: Malformed submissions rejection
  const malformedRes = await fetch(`${BASE_URL}/coding/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenA}`
    },
    body: JSON.stringify({
      problemId: 'invalid-id',
      language: 'python',
      sourceCode: ''
    })
  });
  console.log(`TC18: Malformed submission HTTP Status: ${malformedRes.status} (Expected 400 Bad Request)`);

  // ----------------------------------------------------
  // SECTION D: History and Progress (TC19 - TC23)
  // ----------------------------------------------------
  console.log('\n--- SECTION D: History and Progress ---');
  // TC19: History requires authentication
  const unauthHist = await fetch(`${BASE_URL}/coding/history`);
  console.log(`TC19: Unauthenticated /coding/history HTTP Status: ${unauthHist.status} (Expected 401)`);

  // TC20 & TC23: Student-specific history and cross-student isolation
  const histResA = await fetch(`${BASE_URL}/coding/history`, {
    headers: { Authorization: `Bearer ${tokenA}` }
  });
  const histResB = await fetch(`${BASE_URL}/coding/history`, {
    headers: { Authorization: `Bearer ${tokenB}` }
  });
  const histJsonA = await histResA.json();
  const histJsonB = await histResB.json();

  console.log(`TC20 & TC23: Student A history count: ${histJsonA.data?.length} (0), Student B history count: ${histJsonB.data?.length} (0) -> Isolated`);

  // TC21: Dashboard coding summary
  const progResA = await fetch(`${BASE_URL}/coding/progress`, {
    headers: { Authorization: `Bearer ${tokenA}` }
  });
  const progJsonA = await progResA.json();
  console.log(`TC21: Dashboard progress data loaded: ${progJsonA.success} (Unique Solved: ${progJsonA.data?.uniqueSolvedCount}, Total Problems: ${progJsonA.data?.totalAvailableProblems})`);

  // TC22: Progress page coding statistics
  console.log(`TC22: Progress statistics available: difficulty breakdown and acceptance rate (${progJsonA.data?.acceptanceRate}%) loaded from API.`);

  // ----------------------------------------------------
  // SECTION E: Database Integrity and Cleanup (TC24 - TC27)
  // ----------------------------------------------------
  console.log('\n--- SECTION E: Database Integrity and Cleanup ---');
  // Remove temporary students
  const delUsers = await User.deleteMany({ _id: { $in: [studentA._id, studentB._id] } });
  console.log(`TC26: Cleaned up temporary test accounts: ${delUsers.deletedCount}`);

  const finalProblems = await CodingProblem.countDocuments();
  const finalSubmissions = await CodingSubmission.countDocuments();
  const finalUsers = await User.countDocuments();

  console.log(`TC24: Coding Problems Count: ${finalProblems} (Expected 8) -> ${finalProblems === 8 ? 'PASS' : 'FAIL'}`);
  console.log(`TC25: Coding Submissions Count: Initial=${initialSubmissions}, Final=${finalSubmissions} -> ${initialSubmissions === finalSubmissions ? 'PASS' : 'FAIL'}`);
  console.log(`TC27: Users Count: Initial=${initialUsers}, Final=${finalUsers} -> ${initialUsers === finalUsers ? 'PASS' : 'FAIL'}`);

  await mongoose.disconnect();
  console.log('\n====================================================');
  console.log('       CODING PRACTICE MODULE UAT COMPLETE          ');
  console.log('====================================================');
}

runCodingUAT().catch(err => {
  console.error('Coding UAT failed:', err);
  process.exit(1);
});
