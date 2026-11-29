const path = require('path');
const dotenv = require('dotenv');

// Load environment variables if running as standalone CLI script
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.join(__dirname, '..', '.env') });
}

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

/**
 * Provisions a secure administrator account from environment variables.
 * - Reads ADMIN_EMAIL and ADMIN_PASSWORD.
 * - Hashes password using bcrypt (10 rounds).
 * - Avoids duplicate admin creation.
 * - Does not overwrite existing admin password automatically.
 * - Never logs or exposes plain-text passwords or secret keys.
 */
async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL ? process.env.ADMIN_EMAIL.trim().toLowerCase() : '';
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME ? process.env.ADMIN_NAME.trim() : 'System Administrator';

  if (!adminEmail || !adminPassword) {
    console.error('❌ Provisioning skipped: ADMIN_EMAIL and ADMIN_PASSWORD must be configured in environment variables.');
    return {
      success: false,
      reason: 'MISSING_ENV_VARS'
    };
  }

  // Validate email format
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(adminEmail)) {
    console.error('❌ Provisioning skipped: ADMIN_EMAIL is not a valid email address.');
    return {
      success: false,
      reason: 'INVALID_EMAIL'
    };
  }

  // Validate password strength
  if (adminPassword.length < 8) {
    console.error('❌ Provisioning skipped: ADMIN_PASSWORD must be at least 8 characters long.');
    return {
      success: false,
      reason: 'PASSWORD_TOO_SHORT'
    };
  }

  let connectionManagedLocally = false;
  if (mongoose.connection.readyState !== 1) {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_portal';
    await mongoose.connect(mongoUri);
    connectionManagedLocally = true;
  }

  try {
    // Check if an admin with this email already exists
    const existingUser = await User.findOne({ email: adminEmail });

    if (existingUser) {
      if (existingUser.role === 'admin') {
        console.log(`ℹ️  Administrator account (${adminEmail}) already exists. Existing credentials preserved.`);
        return {
          success: true,
          created: false,
          message: 'Admin already exists'
        };
      } else {
        console.warn(`⚠️  Account with email ${adminEmail} exists as a student. Upgrading role to admin...`);
        existingUser.role = 'admin';
        await existingUser.save();
        console.log(`✅ User (${adminEmail}) role successfully updated to admin.`);
        return {
          success: true,
          created: false,
          upgraded: true,
          message: 'Existing user role elevated to admin'
        };
      }
    }

    // Hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    // Create the new administrator record
    const newAdmin = await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      branch: 'CSE', // Default technical branch required by schema
      yearOfPassing: 2024
    });

    console.log(`✅ Administrator account created successfully: ${newAdmin.email}`);
    return {
      success: true,
      created: true,
      adminId: newAdmin._id
    };
  } catch (error) {
    console.error('❌ Error during administrator provisioning:', error.message);
    return {
      success: false,
      error: error.message
    };
  } finally {
    if (connectionManagedLocally) {
      await mongoose.disconnect();
    }
  }
}

// Allow direct execution via node backend/utils/seedAdmin.js
if (require.main === module) {
  seedAdmin()
    .then((result) => {
      process.exit(result.success ? 0 : 1);
    })
    .catch((err) => {
      console.error('Fatal provisioning error:', err.message);
      process.exit(1);
    });
}

module.exports = seedAdmin;
