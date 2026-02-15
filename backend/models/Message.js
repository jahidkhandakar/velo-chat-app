// ============================================
// MESSAGE MODEL - Database Schema
// ============================================
// This defines what a Message looks like in our database

const mongoose = require('mongoose');

// ============================================
// MESSAGE SCHEMA DEFINITION
// ============================================
const messageSchema = new mongoose.Schema({
  
  // Who sent the message
  sender: {
    type: mongoose.Schema.Types.ObjectId,  // Reference to User model
    ref: 'User',                           // Links to User collection
    required: true
  },

  // Who receives the message
  receiver: {
    type: mongoose.Schema.Types.ObjectId,  // Reference to User model
    ref: 'User',                           // Links to User collection
    required: true
  },

  // The actual message content
  content: {
    type: String,
    required: [true, 'Message content cannot be empty'],
    trim: true,
    maxlength: [2000, 'Message is too long (max 2000 characters)']
  },

  // Message type (text, image, file, voice)
  messageType: {
    type: String,
    enum: ['text', 'image', 'file', 'voice'],  // Only allow these values
    default: 'text'
  },

  // For media messages (image/file URLs)
  mediaUrl: {
    type: String,
    default: null
  },

  // Message status
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read'],  // Message lifecycle
    default: 'sent'
  },

  // Read receipts
  isRead: {
    type: Boolean,
    default: false
  },

  // When message was read
  readAt: {
    type: Date,
    default: null
  },

  // For deleted messages
  isDeleted: {
    type: Boolean,
    default: false
  },

  // Who deleted it (sender/receiver/both)
  deletedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  // For replying to messages (Phase 3 feature)
  replyTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    default: null
  }

}, {
  timestamps: true  // Adds createdAt and updatedAt automatically
});

// ============================================
// INDEXES for faster queries
// ============================================
// When you search messages between two users, this makes it faster

messageSchema.index({ sender: 1, receiver: 1 });  // Compound index
messageSchema.index({ createdAt: -1 });           // Sort by time (newest first)

// ============================================
// METHODS: Mark message as read
// ============================================
messageSchema.methods.markAsRead = function() {
  this.isRead = true;
  this.status = 'read';
  this.readAt = new Date();
  return this.save();
};

// ============================================
// STATIC METHODS: Get conversation between two users
// ============================================
// Usage: Message.getConversation(userId1, userId2)

messageSchema.statics.getConversation = async function(user1Id, user2Id, limit = 50) {
  return this.find({
    $or: [
      { sender: user1Id, receiver: user2Id },
      { sender: user2Id, receiver: user1Id }
    ],
    isDeleted: false
  })
  .populate('sender', 'username avatar')  // Include sender details
  .populate('receiver', 'username avatar') // Include receiver details
  .sort({ createdAt: -1 })                // Newest first
  .limit(limit);                          // Limit results
};

// ============================================
// STATIC METHODS: Get unread message count
// ============================================
messageSchema.statics.getUnreadCount = async function(userId) {
  return this.countDocuments({
    receiver: userId,
    isRead: false,
    isDeleted: false
  });
};

// ============================================
// CREATE AND EXPORT MODEL
// ============================================
const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
