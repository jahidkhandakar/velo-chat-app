// ============================================
// VELO CHAT APP - MAIN SERVER FILE
// ============================================
// This is the heart of your backend!
// Think of it as the "main.dart" of your server

// ============================================
// 1. IMPORT PACKAGES (like import in Dart)
// ============================================
const express = require('express');           // Web framework
const http = require('http');                 // HTTP server
const socketIo = require('socket.io');        // Real-time messaging
const mongoose = require('mongoose');         // MongoDB connector
const cors = require('cors');                 // Cross-Origin Resource Sharing
require('dotenv').config();                   // Load environment variables

// ============================================
// 2. CREATE EXPRESS APP
// ============================================
const app = express();
const server = http.createServer(app);        // Create HTTP server with Express
const io = socketIo(server, {                 // Attach Socket.IO to server
  cors: {
    origin: "*",                              // Allow all origins (for development)
    methods: ["GET", "POST"]
  }
});

// ============================================
// 3. MIDDLEWARE (Code that runs before routes)
// ============================================
// Think of middleware as guards that check/process requests

app.use(cors());                              // Enable CORS (so Flutter can connect)
app.use(express.json());                      // Parse JSON bodies (so we can read req.body)
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ============================================
// 4. BASIC ROUTE (Test endpoint)
// ============================================
// Like a GET endpoint in REST API
// Visit http://localhost:3000/ to see this
app.get('/', (req, res) => {
  res.json({ 
    message: 'Velo Chat API is running! 🚀',
    version: '1.0.0'
  });
});

// ============================================
// 5. MONGODB CONNECTION
// ============================================
// Replace this with your MongoDB Atlas connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/velo-chat';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB!');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
  });

// ============================================
// 6. SOCKET.IO - REAL-TIME CONNECTIONS
// ============================================
// This handles WebSocket connections
// When a user connects, this code runs

io.on('connection', (socket) => {
  console.log('🔌 New user connected:', socket.id);

  // Listen for messages from clients
  socket.on('message', (data) => {
    console.log('📩 Message received:', data);
    // Broadcast to all connected clients
    io.emit('message', data);
  });

  // When user disconnects
  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

// ============================================
// 7. START THE SERVER
// ============================================
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   🚀 VELO CHAT SERVER RUNNING! 🚀    ║
  ║                                       ║
  ║   Port: ${PORT}                       ║
  ║   URL: http://localhost:${PORT}       ║
  ║                                       ║
  ║   Press CTRL+C to stop                ║
  ╚═══════════════════════════════════════╝
  `);
});

// ============================================
// 8. ERROR HANDLING
// ============================================
// Catch any unhandled errors
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
});
