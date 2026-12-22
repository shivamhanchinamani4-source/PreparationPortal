const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const AptitudeQuestion = require('../models/AptitudeQuestion');

// Ensure environment variables are loaded
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const MASTER_DATA_FILE = path.resolve(__dirname, '../../data/aptitude/all_questions.json');
const BATCH_SIZE = 250;

const VALID_CATEGORIES = AptitudeQuestion.SUPPORTED_CATEGORIES || [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

const VALID_DIFFICULTIES = AptitudeQuestion.SUPPORTED_DIFFICULTIES || [
  'Easy',
  'Medium',
  'Hard',
  'Advanced'
];

/**
 * Validates a single aptitude question record prior to database enrichment/insertion.
 */
const validateQuestion = (q) => {
  const questionId = q.questionId ? String(q.questionId).trim() : null;
  const category = (q.category || '').trim();
  const topic = (q.topic || category).trim();
  const subtopic = (q.subtopic || q.topic || 'General').trim();
  const question = (q.question || '').trim();
  const options = q.options;
  const answer = q.answer;
  const explanation = (q.explanation || '').trim();
  const difficulty = (q.difficulty || 'Medium').trim();
  const marks = typeof q.marks === 'number' && q.marks >= 1 ? q.marks : 1;

  if (!question) {
    throw new Error('Question statement is required and cannot be empty.');
  }

  if (!Array.isArray(options) || options.length !== 4) {
    throw new Error(`Question "${question.substring(0, 40)}..." must have exactly four options.`);
  }

  const cleanOptions = options.map((opt) => String(opt).trim());
  if (new Set(cleanOptions.map((o) => o.toLowerCase())).size !== 4 || cleanOptions.some((o) => !o)) {
    throw new Error(`Question "${questionId || question.substring(0, 40)}" must have 4 distinct non-empty options.`);
  }

  if (typeof answer !== 'number' || !Number.isInteger(answer) || answer < 0 || answer > 3) {
    throw new Error(`Question "${questionId || question.substring(0, 40)}" has invalid answer index: ${answer}`);
  }

  if (!explanation) {
    throw new Error(`Question "${questionId || question.substring(0, 40)}" requires a step-by-step explanation.`);
  }

  if (!VALID_CATEGORIES.includes(category)) {
    throw new Error(`Invalid category "${category}" for question "${questionId || question.substring(0, 40)}"`);
  }

  if (!VALID_DIFFICULTIES.includes(difficulty)) {
    throw new Error(`Invalid difficulty "${difficulty}" for question "${questionId || question.substring(0, 40)}"`);
  }

  return {
    ...(questionId ? { questionId } : {}),
    question,
    options: cleanOptions,
    answer,
    explanation,
    category,
    topic,
    subtopic,
    difficulty,
    marks
  };
};

/**
 * Idempotently enriches existing questions (preserving ObjectIds) and seeds
 * missing aptitude questions in manageable batches up to 5,000 unique items.
 */
const seedAptitudeData = async () => {
  if (!fs.existsSync(MASTER_DATA_FILE)) {
    throw new Error(`Master aptitude data file missing: ${MASTER_DATA_FILE}`);
  }

  const rawArray = JSON.parse(fs.readFileSync(MASTER_DATA_FILE, 'utf8'));
  if (!Array.isArray(rawArray) || rawArray.length === 0) {
    throw new Error('Master aptitude file must contain a non-empty array of questions.');
  }

  // Validate every record and check source uniqueness before touching MongoDB
  const validated = [];
  const seenIds = new Set();
  const seenKeys = new Set();

  for (const rawQ of rawArray) {
    const doc = validateQuestion(rawQ);
    if (doc.questionId) {
      if (seenIds.has(doc.questionId)) {
        throw new Error(`Duplicate questionId in source JSON: ${doc.questionId}`);
      }
      seenIds.add(doc.questionId);
    }
    const compositeKey = `${doc.category}:::${doc.question}`;
    if (seenKeys.has(compositeKey)) {
      throw new Error(`Duplicate {category, question} in source JSON: ${compositeKey.substring(0, 80)}`);
    }
    seenKeys.add(compositeKey);
    validated.push(doc);
  }

  await AptitudeQuestion.init();

  const initialDbCount = await AptitudeQuestion.countDocuments();
  const existingRecords = await AptitudeQuestion.find(
    {},
    '_id questionId category question topic subtopic marks'
  ).lean();

  const existingByKey = new Map();
  existingRecords.forEach((rec) => {
    existingByKey.set(`${rec.category}:::${rec.question}`, rec);
  });

  const bulkEnrichOps = [];
  const toInsert = [];
  let enrichedCount = 0;
  let skippedCount = 0;
  let insertedCount = 0;

  for (const doc of validated) {
    const existing = existingByKey.get(`${doc.category}:::${doc.question}`);
    if (existing) {
      const needsUpdate =
        (doc.questionId && existing.questionId !== doc.questionId) ||
        existing.topic !== doc.topic ||
        existing.subtopic !== doc.subtopic ||
        existing.marks !== doc.marks;

      if (needsUpdate) {
        bulkEnrichOps.push({
          updateOne: {
            filter: { _id: existing._id },
            update: {
              $set: {
                ...(doc.questionId ? { questionId: doc.questionId } : {}),
                topic: doc.topic,
                subtopic: doc.subtopic,
                marks: doc.marks
              }
            }
          }
        });
      } else {
        skippedCount++;
      }
    } else {
      toInsert.push(doc);
    }
  }

  // 1. Apply in-place enrichment updates in batches (preserves all ObjectIds)
  if (bulkEnrichOps.length > 0) {
    for (let i = 0; i < bulkEnrichOps.length; i += BATCH_SIZE) {
      const batch = bulkEnrichOps.slice(i, i + BATCH_SIZE);
      const res = await AptitudeQuestion.bulkWrite(batch, { ordered: false });
      enrichedCount += res.modifiedCount || 0;
    }
  }

  // 2. Insert missing questions in manageable batches
  if (toInsert.length > 0) {
    for (let i = 0; i < toInsert.length; i += BATCH_SIZE) {
      const batch = toInsert.slice(i, i + BATCH_SIZE);
      await AptitudeQuestion.insertMany(batch, { ordered: false });
      insertedCount += batch.length;
    }
  }

  const finalDbCount = await AptitudeQuestion.countDocuments();

  // Compute aggregated breakdown
  const [byCategory, byDifficulty, byTopic] = await Promise.all([
    AptitudeQuestion.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    AptitudeQuestion.aggregate([{ $group: { _id: '$difficulty', count: { $sum: 1 } } }]),
    AptitudeQuestion.aggregate([{ $group: { _id: '$topic', count: { $sum: 1 } } }])
  ]);

  const toMap = (arr) =>
    arr.reduce((acc, item) => {
      if (item._id) acc[item._id] = item.count;
      return acc;
    }, {});

  console.log('✅ Aptitude seeding finished.');
  console.log(`   Source JSON total: ${validated.length}`);
  console.log(`   Initial DB count:  ${initialDbCount}`);
  console.log(`   Enriched existing: ${enrichedCount}`);
  console.log(`   Inserted new:      ${insertedCount}`);
  console.log(`   Already up-to-date:${skippedCount}`);
  console.log(`   Final DB count:    ${finalDbCount}`);

  return {
    success: true,
    totalInFiles: validated.length,
    initialDbCount,
    enrichedCount,
    insertedCount,
    skippedCount,
    finalDbCount,
    dbCounts: toMap(byCategory),
    difficultyCounts: toMap(byDifficulty),
    topicCounts: toMap(byTopic)
  };
};

// If run directly from CLI: node backend/utils/seedAptitude.js
if (require.main === module) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_portal';
  mongoose
    .connect(uri)
    .then(async () => {
      console.log('Connected to MongoDB. Starting batched idempotent aptitude seed...');
      await seedAptitudeData();
      await mongoose.disconnect();
      console.log('Database disconnected. Done.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err.message);
      process.exit(1);
    });
}

module.exports = seedAptitudeData;
