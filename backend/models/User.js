// ============================================
//* USER MODEL - Database Schema
// ============================================
// This defines what a User looks like in our database
// Think of it like a Dart class with validation rules

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// ============================================
//* USER SCHEMA DEFINITION
// ============================================
const userSchema = new mongoose.Schema({
  
  // Username - unique identifier
  username: {
    type: String,                    // Data type
    required: [true, 'Username is required'],  // Validation
    unique: true,                    // No duplicate usernames
    trim: true,                      // Remove whitespace
    lowercase: true,                 // Convert to lowercase
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [20, 'Username must be less than 20 characters']
  },

  // Password - will be hashed before saving
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
    // NOTE: We'll hash this before saving to DB
  },

  // Profile Picture URL (optional for now)
  avatar: {
    type: String,
    default: 'https://via.placeholder.com/150' // Default avatar
  },

  // Status message ("Hey there! I'm using Velo")
  statusMessage: {
    type: String,
    default: 'Hey there! I am using Velo Chat',
    maxlength: [100, 'Status message too long']
  },

  // Online status
  isOnline: {
    type: Boolean,
    default: false
  },

  // Last seen timestamp
  lastSeen: {
    type: Date,
    default: Date.now
  },

  // Socket ID (for real-time messaging)
  // This changes every time user connects
  socketId: {
    type: String,
    default: null
  }

}, {
  // Mongoose options
  timestamps: true  // Automatically adds createdAt and updatedAt
});

// ============================================
//* MIDDLEWARE: Hash password before saving
// ============================================
// This runs BEFORE saving a user to database
// "pre" = before, "save" = the save operation

userSchema.pre('save', async function(next) {
  // Only hash if password was modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // Generate salt (random data for hashing)
    const salt = await bcrypt.genSalt(10);
    
    // Hash the password with the salt
    this.password = await bcrypt.hash(this.password, salt);
    
    next(); // Continue to save
  } catch (error) {
    next(error); // Pass error to next middleware
  }
});

// ============================================
//* METHODS: Compare password for login
// ============================================
// Custom method to check if entered password matches hashed password
// Usage: user.comparePassword('password123')

userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    // bcrypt.compare returns true/false
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw error;
  }
};

// ============================================
//* METHODS: Remove sensitive data when converting to JSON
// ============================================
// When we send user data to frontend, we don't want to send password!

userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;  // Remove password from response
  return user;
};

// ============================================
//* CREATE AND EXPORT MODEL
// ============================================
// 'User' = model name
// userSchema = the schema we defined above
// This creates a collection called 'users' in MongoDB

const User = mongoose.model('User', userSchema);

module.exports = User;
