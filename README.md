# 🚀 Velo - The Ultimate Chat App

A real-time chat application built with Flutter (Frontend) and Node.js + Socket.IO (Backend).

## 📱 Features

### 🔴 Phase 1: MVP (Currently Building)
- [x] User Authentication (Register/Login)
- [x] JWT Token Management
- [x] Database Models (User & Message)
- [ ] One-on-One Real-time Chat
- [ ] User List (Online/Offline Status)
- [ ] Message History
- [ ] Read Receipts

### 🟡 Phase 2: Core Features (Coming Soon)
- Message Persistence
- User Profiles & Avatars
- Typing Indicators
- Push Notifications
- Search Functionality

### 🟢 Phase 3: Enhanced Features
- Media Sharing (Images, Files)
- Group Chats
- Message Actions (Edit, Delete, Reply)
- Voice Messages
- Emoji Reactions

### 🔵 Phase 4: Advanced Features
- Video/Voice Calls
- Stories/Status
- End-to-End Encryption
- Custom Themes

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.IO** - Real-time communication
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **Flutter** - Cross-platform mobile framework
- **Dart** - Programming language

## 📁 Project Structure

```
velo-chat-app/
├── backend/
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & validation
│   ├── config/          # Configuration files
│   ├── utils/           # Helper functions
│   ├── server.js        # Main server file
│   ├── .env             # Environment variables
│   └── package.json     # Dependencies
└── frontend/            # Flutter app (coming soon)
    └── ...
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Atlas or Local)
- npm or yarn

### Backend Setup

1. Clone the repository
```bash
git clone <your-repo-url>
cd velo-chat-app/backend
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file in backend folder
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

4. Run the server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

5. Server should be running at `http://localhost:3000`

### Test Endpoints

Once the server is running, test these endpoints in your browser:

- **Server Status**: `http://localhost:3000/`
- **Create Test User**: `http://localhost:3000/api/test/create-user`
- **View Users**: `http://localhost:3000/api/test/users`
- **Test Login**: `http://localhost:3000/api/test/login?username=testuser123&password=password123`

## 📝 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile

### Messages
- `GET /api/messages/:userId` - Get conversation with user
- `POST /api/messages` - Send message
- `PUT /api/messages/:id/read` - Mark message as read

### WebSocket Events
- `connection` - User connects
- `disconnect` - User disconnects
- `message` - Send/receive messages
- `typing` - Typing indicator
- `user_online` - User comes online
- `user_offline` - User goes offline

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ Input validation
- ✅ Secure password requirements
- 🔜 Rate limiting
- 🔜 End-to-end encryption

## 📊 Development Progress

**Week 1-2: Foundation** ✅
- [x] Project setup
- [x] Backend architecture
- [x] Database setup
- [x] Basic server structure
- [x] User & Message models

**Week 3: Core Chat** (In Progress)
- [ ] Authentication endpoints
- [ ] Real-time messaging
- [ ] User list
- [ ] Chat UI

## 🤝 Contributing

This is a learning project! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning!

## 👨‍💻 Author

Built with 🔥 by [Your Name]

## 📞 Support

If you have questions or need help:
- Open an issue on GitHub
- Check the documentation
- Contact: [your-email]

---

**Status**: 🟢 Active Development | **Version**: 1.0.0-alpha