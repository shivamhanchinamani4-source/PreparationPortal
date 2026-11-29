const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const TechnicalQuestion = require('../models/TechnicalQuestion');

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

/**
 * Seed technical questions from backend/data/technicalQuestions.json
 * Ensures idempotency: will not create duplicate questions.
 *
 * @param {boolean} force - If true, clears existing technical questions and re-seeds.
 */
const seedTechnicalData = async (force = false) => {
  try {
    const jsonPath = path.resolve(__dirname, '../data/technicalQuestions.json');
    if (!fs.existsSync(jsonPath)) {
      console.error(`❌ Data file not found: ${jsonPath}`);
      return { success: false, message: 'Data file not found' };
    }

    const rawData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    // Validate schema integrity of every record
    for (const q of rawData) {
      if (!q.branch || !q.subject || !q.topic || !q.difficulty || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number' || !q.explanation) {
        throw new Error(`Invalid technical question schema in seed file: "${q.question || 'unnamed'}"`);
      }
    }

    const count = await TechnicalQuestion.countDocuments();

    if (force) {
      console.log('🔄 Force flag detected. Clearing existing technical questions...');
      await TechnicalQuestion.deleteMany({});
      await TechnicalQuestion.insertMany(rawData);
      console.log(`✅ Successfully seeded ${rawData.length} technical questions (force mode).`);
      return { success: true, seededCount: rawData.length, mode: 'force' };
    }

    if (count === 0) {
      await TechnicalQuestion.insertMany(rawData);
      console.log(`✅ Successfully seeded ${rawData.length} verified technical questions across 13 engineering branches.`);
      return { success: true, seededCount: rawData.length, mode: 'initial' };
    }

    // Incremental / idempotent seed: only insert questions that do not yet exist
    let insertedCount = 0;
    let skippedCount = 0;

    for (const item of rawData) {
      const exists = await TechnicalQuestion.findOne({ branch: item.branch, question: item.question });
      if (!exists) {
        await TechnicalQuestion.create(item);
        insertedCount++;
      } else {
        skippedCount++;
      }
    }

    const totalNow = await TechnicalQuestion.countDocuments();
    console.log(`ℹ️  Idempotent seed complete: ${insertedCount} inserted, ${skippedCount} skipped (already existed). Total: ${totalNow}`);
    return {
      success: true,
      seededCount: insertedCount,
      skippedCount,
      totalInDb: totalNow,
      mode: 'idempotent'
    };
  } catch (error) {
    console.error('❌ Error during technical questions seeding:', error.message);
    return { success: false, error: error.message };
  }
};

if (require.main === module) {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement_portal';
  mongoose.connect(uri).then(async () => {
    console.log('Connected to MongoDB. Seeding technical questions...');
    await seedTechnicalData(process.argv.includes('--force'));
    await mongoose.disconnect();
    console.log('Done.');
    process.exit(0);
  }).catch(err => {
    console.error('Connection failed:', err.message);
    process.exit(1);
  });
}

module.exports = seedTechnicalData;
