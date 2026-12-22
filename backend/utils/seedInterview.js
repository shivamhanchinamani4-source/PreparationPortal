const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const InterviewQuestion = require('../models/InterviewQuestion');

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const DATASET_FILES = [
  'useCasesPart1.js',
  'useCasesPart2.js',
  'tech_c_cpp.js',
  'tech_java_python.js',
  'tech_oop_dsa.js',
  'tech_dbms_sql.js',
  'tech_os_cn.js',
  'tech_se_web.js'
];

/**
 * Load existing static archive questions from data/interview/interview_data.json
 * preserving their exact IDs (e.g. hr_001 .. dsa_002) for seamless progress compatibility.
 */
const loadArchiveQuestions = () => {
  const archivePath = path.resolve(__dirname, '../../data/interview/interview_data.json');
  if (!fs.existsSync(archivePath)) {
    throw new Error(`Archive dataset missing at: ${archivePath}`);
  }
  const raw = JSON.parse(fs.readFileSync(archivePath, 'utf8'));
  const mapped = [];

  for (const [secKey, secObj] of Object.entries(raw)) {
    if (!secObj || !Array.isArray(secObj.questions)) continue;
    for (const q of secObj.questions) {
      mapped.push({
        questionId: String(q.id).trim(),
        section: 'Classic Interview Archive',
        category: String(q.category || secObj.title || secKey).trim(),
        topic: String(secObj.title || secKey).trim(),
        questionType: 'archive',
        title: String(q.question || '').trim().slice(0, 240),
        question: String(q.question || '').trim(),
        scenario: '',
        problemStatement: '',
        interviewerExpects: '',
        suggestedApproach: [],
        sampleAnswer: String(q.answer || '').trim(),
        realWorldExample: q.example ? String(q.example).trim() : '',
        importantPoints: Array.isArray(q.keyPoints) && q.keyPoints.length > 0
          ? q.keyPoints.map((pt) => String(pt).trim()).filter(Boolean)
          : (q.tips ? [String(q.tips).trim()] : []),
        technicalConcepts: [String(q.category || secKey).trim()],
        difficulty: secKey === 'hr' ? 'Easy' : 'Medium'
      });
    }
  }
  return mapped;
};

/**
 * Load and validate all 460 new questions + preserved classic archive questions.
 */
const loadAndValidateAllQuestions = async () => {
  const dataDir = path.resolve(__dirname, '../data/interview');
  const records = [];

  for (const fileName of DATASET_FILES) {
    const fullPath = path.join(dataDir, fileName);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Missing dataset file: ${fullPath}`);
    }
    const batch = require(fullPath);
    if (!Array.isArray(batch)) {
      throw new Error(`Dataset file must export an array: ${fileName}`);
    }
    records.push(...batch);
  }

  const archiveRecords = loadArchiveQuestions();
  records.push(...archiveRecords);

  const seenIds = new Set();
  const seenQuestions = new Set();

  for (const item of records) {
    if (!item.questionId || seenIds.has(item.questionId)) {
      throw new Error(`Duplicate or missing questionId detected: "${item.questionId}"`);
    }
    seenIds.add(item.questionId);

    const qText = (item.question || item.title || '').trim().toLowerCase();
    if (!qText || seenQuestions.has(qText)) {
      throw new Error(`Duplicate or empty question text on ID "${item.questionId}"`);
    }
    seenQuestions.add(qText);

    if (!item.sampleAnswer || item.sampleAnswer.trim().length < 20) {
      throw new Error(`Missing or too-short sampleAnswer on "${item.questionId}"`);
    }

    if (item.questionType !== 'archive') {
      if (!item.realWorldExample || item.realWorldExample.trim().length < 15) {
        throw new Error(`Missing realWorldExample on "${item.questionId}"`);
      }
      if (!Array.isArray(item.importantPoints) || item.importantPoints.length === 0) {
        throw new Error(`Missing importantPoints on "${item.questionId}"`);
      }
    }

    if (item.questionType === 'use_case') {
      if (!item.scenario || !item.problemStatement || !item.interviewerExpects || !Array.isArray(item.suggestedApproach) || item.suggestedApproach.length === 0) {
        throw new Error(`Incomplete use-case structure on "${item.questionId}"`);
      }
    }

    // Validate through Mongoose model rules cleanly without deprecated validateSync()
    const doc = new InterviewQuestion(item);
    await doc.validate();
  }

  return records;
};

/**
 * Idempotently seed InterviewQuestion collection in safe chunks.
 * Never deletes existing student progress or unrelated records.
 *
 * @param {boolean} updateExisting - If true, updates non-progress question fields on existing questionIds; otherwise strictly insert-if-absent.
 */
const seedInterviewData = async (updateExisting = false) => {
  try {
    const records = await loadAndValidateAllQuestions();
    const BATCH_SIZE = 100;
    let upsertedCount = 0;
    let matchedCount = 0;
    let modifiedCount = 0;

    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const chunk = records.slice(i, i + BATCH_SIZE);
      const ops = chunk.map((item) => {
        if (updateExisting) {
          const { createdAt, ...rest } = item;
          return {
            updateOne: {
              filter: { questionId: item.questionId },
              update: { $set: rest, $setOnInsert: { createdAt: createdAt || new Date() } },
              upsert: true
            }
          };
        }
        return {
          updateOne: {
            filter: { questionId: item.questionId },
            update: { $setOnInsert: item },
            upsert: true
          }
        };
      });

      const result = await InterviewQuestion.bulkWrite(ops, { ordered: false });
      upsertedCount += result.upsertedCount || 0;
      matchedCount += result.matchedCount || 0;
      modifiedCount += result.modifiedCount || 0;
    }

    const totalInDb = await InterviewQuestion.countDocuments();
    console.log(
      `✅ Idempotent Interview Seed Complete: ${upsertedCount} inserted, ${matchedCount} existing matched, ${modifiedCount} updated. Total in DB: ${totalInDb}`
    );
    return {
      success: true,
      validatedCount: records.length,
      insertedCount: upsertedCount,
      matchedCount,
      modifiedCount,
      totalInDb
    };
  } catch (error) {
    console.error('❌ Error seeding interview questions:', error.message);
    return { success: false, error: error.message };
  }
};

if (require.main === module) {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement_portal';
  const updateMode = process.argv.includes('--update');

  mongoose
    .connect(uri)
    .then(async () => {
      console.log('Connected to MongoDB. Running idempotent Interview Question seeder...');
      const res = await seedInterviewData(updateMode);
      await mongoose.disconnect();
      if (!res.success) process.exit(1);
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ MongoDB connection failed:', err.message);
      process.exit(1);
    });
}

module.exports = {
  seedInterviewData,
  loadAndValidateAllQuestions
};
