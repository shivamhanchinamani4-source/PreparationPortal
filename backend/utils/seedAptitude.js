const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const AptitudeQuestion = require('../models/AptitudeQuestion');

// Ensure environment variables are loaded
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const DATA_FILES = [
  { file: 'quantitative.json', category: 'Quantitative Aptitude' },
  { file: 'logical.json', category: 'Logical Reasoning' },
  { file: 'verbal.json', category: 'Verbal Ability' },
  { file: 'di.json', category: 'Data Interpretation' },
  { file: 'analytical.json', category: 'Analytical Ability' }
];

/**
 * Validates the schema of an aptitude question object
 * @param {object} q 
 * @param {string} fallbackCategory 
 * @returns {object} validated question object
 */
const validateQuestion = (q, fallbackCategory) => {
  const category = (q.category || fallbackCategory || '').trim();
  const question = (q.question || '').trim();
  const options = q.options;
  const answer = q.answer;
  const explanation = (q.explanation || '').trim();
  const difficulty = (q.difficulty || 'Medium').trim();
  const topic = (q.topic || 'General').trim();

  if (!question) {
    throw new Error('Question statement is required and cannot be empty.');
  }

  if (!Array.isArray(options) || options.length !== 4) {
    throw new Error(`Question "${question.substring(0, 30)}..." must have exactly four options.`);
  }

  if (typeof answer !== 'number' || answer < 0 || answer > 3) {
    throw new Error(`Question "${question.substring(0, 30)}..." has invalid answer index: ${answer}`);
  }

  if (!explanation) {
    throw new Error(`Question "${question.substring(0, 30)}..." requires an explanation.`);
  }

  const validCategories = AptitudeQuestion.SUPPORTED_CATEGORIES || [
    'Quantitative Aptitude',
    'Logical Reasoning',
    'Verbal Ability',
    'Data Interpretation',
    'Analytical Ability'
  ];

  if (!validCategories.includes(category)) {
    throw new Error(`Invalid category "${category}" for question "${question.substring(0, 30)}..."`);
  }

  if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) {
    throw new Error(`Invalid difficulty "${difficulty}" for question "${question.substring(0, 30)}..."`);
  }

  return {
    question,
    options: options.map(opt => String(opt).trim()),
    answer,
    explanation,
    category,
    difficulty,
    topic
  };
};

/**
 * Idempotently seeds the aptitude questions collection across all five categories.
 * Strict Database Safety:
 * - Does not delete or drop any existing records.
 * - Detects existing questions by composite key { category, question }.
 * - Inserts only missing questions.
 *
 * @returns {Promise<object>} Seeding statistics
 */
const seedAptitudeData = async () => {
  try {
    const rawQuestionsByCategory = {};
    const allValidatedQuestions = [];

    // 1. Load and validate all five JSON files
    for (const item of DATA_FILES) {
      const filePath = path.resolve(__dirname, '../../data/aptitude', item.file);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Aptitude data file missing: ${filePath}`);
      }

      const fileContent = fs.readFileSync(filePath, 'utf8');
      const rawArray = JSON.parse(fileContent);

      if (!Array.isArray(rawArray)) {
        throw new Error(`Expected array in ${item.file}, received ${typeof rawArray}`);
      }

      rawQuestionsByCategory[item.category] = rawArray.length;

      rawArray.forEach(rawQ => {
        const validated = validateQuestion(rawQ, item.category);
        allValidatedQuestions.push(validated);
      });
    }

    const totalInFiles = allValidatedQuestions.length;
    const initialDbCount = await AptitudeQuestion.countDocuments();

    let insertedCount = 0;
    let skippedCount = 0;

    // Fast path: if database is currently empty, insert in batches
    if (initialDbCount === 0) {
      // Ensure indexes are built
      await AptitudeQuestion.init();
      
      const batchSize = 100;
      for (let i = 0; i < allValidatedQuestions.length; i += batchSize) {
        const batch = allValidatedQuestions.slice(i, i + batchSize);
        await AptitudeQuestion.insertMany(batch, { ordered: false });
        insertedCount += batch.length;
      }
    } else {
      // Incremental idempotent path: check existing question by category + question text
      // Preload existing keys into memory for fast O(1) duplicate checks
      const existingRecords = await AptitudeQuestion.find({}, 'category question').lean();
      const existingSet = new Set(existingRecords.map(r => `${r.category}:::${r.question}`));

      const toInsert = [];
      for (const q of allValidatedQuestions) {
        const key = `${q.category}:::${q.question}`;
        if (!existingSet.has(key)) {
          toInsert.push(q);
          existingSet.add(key); // prevent intra-batch duplicates
        } else {
          skippedCount++;
        }
      }

      if (toInsert.length > 0) {
        const batchSize = 100;
        for (let i = 0; i < toInsert.length; i += batchSize) {
          const batch = toInsert.slice(i, i + batchSize);
          await AptitudeQuestion.insertMany(batch, { ordered: false });
          insertedCount += batch.length;
        }
      }
    }

    const finalDbCount = await AptitudeQuestion.countDocuments();

    // Calculate per-category counts in DB
    const dbCategoryCounts = {};
    for (const item of DATA_FILES) {
      dbCategoryCounts[item.category] = await AptitudeQuestion.countDocuments({ category: item.category });
    }

    console.log(`✅ Seed execution finished.`);
    console.log(`   Source JSON total: ${totalInFiles}`);
    console.log(`   Initial in DB:     ${initialDbCount}`);
    console.log(`   Inserted:          ${insertedCount}`);
    console.log(`   Skipped (existed): ${skippedCount}`);
    console.log(`   Final in DB:       ${finalDbCount}`);

    return {
      success: true,
      totalInFiles,
      initialDbCount,
      insertedCount,
      skippedCount,
      finalDbCount,
      sourceCounts: rawQuestionsByCategory,
      dbCounts: dbCategoryCounts
    };
  } catch (error) {
    console.error('❌ Error during aptitude seeding:', error.message);
    throw error;
  }
};

// If run directly from CLI: node backend/utils/seedAptitude.js
if (require.main === module) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_portal';
  mongoose.connect(uri).then(async () => {
    console.log('Connected to MongoDB. Starting idempotent aptitude seed...');
    await seedAptitudeData();
    await mongoose.disconnect();
    console.log('Database disconnected. Done.');
    process.exit(0);
  }).catch(err => {
    console.error('Connection failed:', err.message);
    process.exit(1);
  });
}

module.exports = seedAptitudeData;
