// ============================================
// TEST ROUTES - For testing database operations
// ============================================
// These routes help you test if models work
// DELETE THIS FILE after testing!

const express = require('express');
const router = express.Router();
const { User, Message } = require('../models');

// ============================================
// TEST 1: Create a test user
// ============================================
// Visit: http://localhost:3000/api/test/create-user
router.get('/create-user', async (req, res) => {
  try {
    // Create a test user
    const testUser = new User({
      username: 'testuser123',
      password: 'password123'  // Will be hashed automatically!
    });

    await testUser.save();

    res.json({
      success: true,
      message: 'Test user created!',
      user: testUser  // Password will be removed (toJSON method)
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// ============================================
// TEST 2: Get all users
// ============================================
// Visit: http://localhost:3000/api/test/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    
    res.json({
      success: true,
      count: users.length,
      users: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ============================================
// TEST 3: Test password comparison
// ============================================
// Visit: http://localhost:3000/api/test/login?username=testuser123&password=password123
router.get('/login', async (req, res) => {
  try {
    const { username, password } = req.query;

    // Find user
    const user = await User.findOne({ username });
    
    if (!user) {
      return res.json({
        success: false,
        message: 'User not found'
      });
    }

    // Test password
    const isMatch = await user.comparePassword(password);

    res.json({
      success: true,
      passwordMatch: isMatch,
      message: isMatch ? 'Password correct!' : 'Password incorrect!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ============================================
// TEST 4: Delete all test data
// ============================================
// Visit: http://localhost:3000/api/test/clear
router.get('/clear', async (req, res) => {
  try {
    await User.deleteMany({});
    await Message.deleteMany({});

    res.json({
      success: true,
      message: 'All data cleared!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
