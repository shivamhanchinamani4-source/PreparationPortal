const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const CodingProblem = require('../models/CodingProblem');

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

/**
 * Seed coding problems from backend/data/codingProblems.json
 * Ensures idempotency: will not create duplicate problems.
 *
 * @param {boolean} force - If true, clears existing problems and re-seeds.
 */
const seedCodingData = async (force = false) => {
  try {
    const jsonPath = path.resolve(__dirname, '../data/codingProblems.json');
    if (!fs.existsSync(jsonPath)) {
      console.error(`❌ Data file not found: ${jsonPath}`);
      return { success: false, message: 'Data file not found' };
    }

    const rawData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    // Validate problem integrity
    for (const problem of rawData) {
      if (!problem.title || !problem.slug || !problem.difficulty || !problem.category || !problem.topic) {
        throw new Error(`Invalid problem record: missing required metadata for '${problem.title || 'unnamed'}'`);
      }
      if (!problem.starterCode || !problem.starterCode.c || !problem.starterCode.cpp || !problem.starterCode.java || !problem.starterCode.python) {
        throw new Error(`Problem '${problem.title}' is missing starterCode templates for one or more languages (c, cpp, java, python)`);
      }
      if (!Array.isArray(problem.sampleTestCases) || problem.sampleTestCases.length === 0) {
        throw new Error(`Problem '${problem.title}' must contain at least one sample test case`);
      }
      if (!Array.isArray(problem.hiddenTestCases) || problem.hiddenTestCases.length === 0) {
        throw new Error(`Problem '${problem.title}' must contain at least one hidden test case`);
      }
    }

    const count = await CodingProblem.countDocuments();

    if (force) {
      console.log('🔄 Force flag detected. Clearing existing coding problems...');
      await CodingProblem.deleteMany({});
      await CodingProblem.insertMany(rawData);
      console.log(`✅ Successfully seeded ${rawData.length} coding problems (force mode).`);
      return { success: true, seededCount: rawData.length, mode: 'force' };
    }

    if (count === 0) {
      await CodingProblem.insertMany(rawData);
      console.log(`✅ Successfully seeded ${rawData.length} coding problems into empty collection.`);
      return { success: true, seededCount: rawData.length, mode: 'initial' };
    }

    // Idempotent upsert: prevent duplicates based on slug
    let inserted = 0;
    let updated = 0;

    for (const item of rawData) {
      const existing = await CodingProblem.findOne({ slug: item.slug });
      if (!existing) {
        await CodingProblem.create(item);
        inserted++;
      } else {
        // Update fields while preserving existing document
        existing.title = item.title;
        existing.difficulty = item.difficulty;
        existing.category = item.category;
        existing.topic = item.topic;
        existing.supportedLanguages = item.supportedLanguages;
        existing.description = item.description;
        existing.inputFormat = item.inputFormat;
        existing.outputFormat = item.outputFormat;
        existing.constraints = item.constraints;
        existing.starterCode = item.starterCode;
        existing.sampleTestCases = item.sampleTestCases;
        existing.hiddenTestCases = item.hiddenTestCases;
        await existing.save();
        updated++;
      }
    }

    console.log(`ℹ️  CodingProblem seeding completed: ${inserted} inserted, ${updated} updated, 0 duplicates.`);
    return { success: true, inserted, updated, mode: 'idempotent' };
  } catch (error) {
    console.error('❌ Error during coding problems seeding:', error.message);
    throw error;
  }
};

if (require.main === module) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_portal';
  mongoose.connect(uri).then(async () => {
    console.log('Connected to MongoDB. Seeding coding problems...');
    await seedCodingData(process.argv.includes('--force'));
    await mongoose.disconnect();
    console.log('Done.');
    process.exit(0);
  }).catch(err => {
    console.error('Connection failed:', err.message);
    process.exit(1);
  });
}

module.exports = seedCodingData;
