const mongoose = require('mongoose');
const express = require('express');
const http = require('http');
const jwt = require('jsonwebtoken');
require('dotenv').config({ path: './.env' });

const TechnicalQuestion = require('./models/TechnicalQuestion');
const TechnicalResult = require('./models/TechnicalResult');
const User = require('./models/User');
const technicalRoutes = require('./routes/technicalRoutes');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const PORT = 5012;

const BRANCHES = [
  'CSE', 'ISE', 'ECE', 'EEE', 'Mechanical', 'Civil',
  'AI & ML', 'AI & DS', 'Chemical', 'Biotechnology',
  'Automobile', 'Aerospace', 'Robotics & Automation'
];

async function runTests() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_portal');

  const app = express();
  app.use(express.json());
  app.use('/api/technical', technicalRoutes);

  const server = http.createServer(app);
  await new Promise(resolve => server.listen(PORT, resolve));

  const results = {
    totalDbQuestions: await TechnicalQuestion.countDocuments(),
    branchCounts: {},
    difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
    subjectsByBranch: {},
    apiBranchChecks: {},
    securityChecks: {
      answersHiddenBeforeSubmit: true,
      explanationsHiddenBeforeSubmit: true,
      crossBranchBlocked: false
    },
    submitTest: { passed: false, score: 0, total: 0 },
    historyIsolationTest: { passed: false }
  };

  // DB Analysis
  const allQuestions = await TechnicalQuestion.find();
  for (const q of allQuestions) {
    results.branchCounts[q.branch] = (results.branchCounts[q.branch] || 0) + 1;
    results.difficultyCounts[q.difficulty] = (results.difficultyCounts[q.difficulty] || 0) + 1;
    if (!results.subjectsByBranch[q.branch]) results.subjectsByBranch[q.branch] = new Set();
    results.subjectsByBranch[q.branch].add(q.subject);
  }
  for (const b of Object.keys(results.subjectsByBranch)) {
    results.subjectsByBranch[b] = Array.from(results.subjectsByBranch[b]);
  }

  // Helper fetch
  async function apiGet(path, token) {
    const res = await fetch(`http://127.0.0.1:${PORT}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  }

  async function apiPost(path, body, token) {
    const res = await fetch(`http://127.0.0.1:${PORT}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  }

  // Create temporary test users for testing
  const cseUser = await User.findOneAndUpdate(
    { email: 'test_cse_p27@example.com' },
    { name: 'CSE Test Student', email: 'test_cse_p27@example.com', password: 'password123', branch: 'CSE' },
    { upsert: true, new: true }
  );
  const eceUser = await User.findOneAndUpdate(
    { email: 'test_ece_p27@example.com' },
    { name: 'ECE Test Student', email: 'test_ece_p27@example.com', password: 'password123', branch: 'ECE' },
    { upsert: true, new: true }
  );

  const cseToken = jwt.sign({ id: cseUser._id, branch: cseUser.branch }, JWT_SECRET, { expiresIn: '1h' });
  const eceToken = jwt.sign({ id: eceUser._id, branch: eceUser.branch }, JWT_SECRET, { expiresIn: '1h' });

  // 1. Test each of the 13 branches via API with a student registered in that branch
  for (const branch of BRANCHES) {
    const branchStudent = await User.findOneAndUpdate(
      { email: `test_${branch.toLowerCase().replace(/[^a-z0-9]/g, '')}_p27@example.com` },
      { name: `${branch} Student`, email: `test_${branch.toLowerCase().replace(/[^a-z0-9]/g, '')}_p27@example.com`, password: 'password123', branch },
      { upsert: true, new: true }
    );
    const token = jwt.sign({ id: branchStudent._id, branch: branchStudent.branch }, JWT_SECRET, { expiresIn: '1h' });

    const res = await apiGet(`/api/technical/questions?branch=${encodeURIComponent(branch)}`, token);
    results.apiBranchChecks[branch] = {
      status: res.status,
      questionCount: Array.isArray(res.data) ? res.data.length : 0
    };

    if (Array.isArray(res.data)) {
      for (const q of res.data) {
        if (q.answer !== undefined) results.securityChecks.answersHiddenBeforeSubmit = false;
        if (q.explanation !== undefined) results.securityChecks.explanationsHiddenBeforeSubmit = false;
      }
    }
  }

  // 2. Cross-branch access test: CSE student requests ECE questions
  const crossRes = await apiGet('/api/technical/questions?branch=ECE', cseToken);
  if (crossRes.status === 403) {
    results.securityChecks.crossBranchBlocked = true;
  }

  // 3. Submit and evaluate test for CSE student
  const cseQuestionsRes = await apiGet('/api/technical/questions?branch=CSE', cseToken);
  const questions = cseQuestionsRes.data;
  // Look up raw answers from DB for 2 questions to simulate 1 correct and 1 incorrect
  const q1Raw = await TechnicalQuestion.findById(questions[0]._id);
  const q2Raw = await TechnicalQuestion.findById(questions[1]._id);
  const wrongAns = (q2Raw.answer + 1) % 4;

  const submitPayload = {
    branch: 'CSE',
    answers: {
      [questions[0]._id]: q1Raw.answer, // correct
      [questions[1]._id]: wrongAns      // incorrect
    }
  };

  const submitRes = await apiPost('/api/technical/submit', submitPayload, cseToken);
  if (submitRes.status === 200 && submitRes.data && submitRes.data.result) {
    results.submitTest = {
      passed: submitRes.data.result.score === 1 && submitRes.data.result.totalQuestions === 2,
      score: submitRes.data.result.score,
      total: submitRes.data.result.totalQuestions,
      hasDetailedReview: Array.isArray(submitRes.data.result.detailedResults) && submitRes.data.result.detailedResults.length === 2
    };
  }

  // 4. Test student history isolation
  const cseHist = await apiGet('/api/technical/history', cseToken);
  const eceHist = await apiGet('/api/technical/history', eceToken);

  results.historyIsolationTest = {
    passed: cseHist.status === 200 && eceHist.status === 200 &&
      cseHist.data.length >= 1 && eceHist.data.length === 0,
    cseHistCount: cseHist.data ? cseHist.data.length : 0,
    eceHistCount: eceHist.data ? eceHist.data.length : 0
  };

  // Cleanup test users and test results
  await User.deleteMany({ email: { $regex: /_p27@example\.com$/ } });
  await TechnicalResult.deleteMany({ studentId: cseUser._id });

  server.close();
  await mongoose.disconnect();

  console.log(JSON.stringify(results, null, 2));
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
