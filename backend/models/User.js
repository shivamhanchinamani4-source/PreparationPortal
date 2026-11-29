const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SUPPORTED_BRANCHES = [
  'CSE',
  'ISE',
  'ECE',
  'EEE',
  'Mechanical',
  'Civil',
  'AI & ML',
  'AI & DS',
  'Chemical',
  'Biotechnology',
  'Automobile',
  'Aerospace',
  'Robotics & Automation'
];

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your full name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/,
      'Please provide a valid email address'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false // Exclude password hash from queries by default
  },
  branch: {
    type: String,
    enum: {
      values: [...SUPPORTED_BRANCHES, null],
      message: '{VALUE} is not a supported engineering branch'
    },
    default: null
  },
  semester: {
    type: Number,
    min: [1, 'Semester must be between 1 and 8'],
    max: [8, 'Semester must be between 1 and 8'],
    default: null
  },
  college: {
    type: String,
    trim: true,
    maxlength: [150, 'College name cannot exceed 150 characters'],
    default: null
  },
  role: {
    type: String,
    enum: {
      values: ['student', 'admin'],
      message: '{VALUE} is not a valid user role'
    },
    default: 'student',
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Instance method to check password validity
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Ensure password is never included in toJSON serialization
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.__v;
  return userObject;
};

// Attach supported branches constant to User model for easy reuse
userSchema.statics.SUPPORTED_BRANCHES = SUPPORTED_BRANCHES;
userSchema.statics.ROLES = ['student', 'admin'];

module.exports = mongoose.model('User', userSchema);
