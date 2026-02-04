# Chat App - Frontend & Backend

A simple real-time chat application with Node.js backend and vanilla JavaScript frontend.

## Project Structure

```
chat-app-assets/
├── index.html           # Main HTML file
├── app.js              # Frontend JavaScript
├── styles.css          # Styling
├── server.js           # Backend server (Node.js/Express)
├── package.json        # Node.js dependencies
├── chat-app-assets/    # Asset files (images, icons)
└── README.md           # This file
```

## Setup Instructions

### 1. Install Backend Dependencies

```bash
cd c:\Users\shash\OneDrive\Attachments\Desktop\chat-app-assets
npm install
```

This installs:
- `express` - Web framework
- `cors` - Enable cross-origin requests
- `body-parser` - Parse JSON requests
- `uuid` - Generate unique IDs

### 2. Start the Backend Server

```bash
npm start
```

Backend will run on: **http://localhost:3001**

### 3. Start the Frontend Server (in a different terminal)

```bash
cd c:\Users\shash\OneDrive\Attachments\Desktop\chat-app-assets
python -m http.server 8000
```

Frontend will run on: **http://localhost:8000**

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Messages
- `POST /api/messages` - Send a message
- `GET /api/messages` - Get all messages
- `GET /api/messages/:userId` - Get user's messages

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

### Health Check
- `GET /api/health` - Check if backend is running

## Features

✅ User Registration & Login
✅ Send and receive messages
✅ Real-time message display
✅ User authentication
✅ Responsive design
✅ Simple & clean UI

## Future Enhancements

- Add database (MongoDB, PostgreSQL)
- Add real-time messaging with WebSocket
- Add private conversations
- Add message persistence
- Add user avatars
- Add typing indicators
- Add message read receipts
- Add emoji support
- Add file sharing

## Running Both Servers

### Option 1: Using Two Terminals
**Terminal 1:**
```bash
npm start
```

**Terminal 2:**
```bash
python -m http.server 8000
```

### Option 2: Using VS Code Tasks
1. Open Command Palette (Ctrl+Shift+P)
2. Run "Tasks: Run Task"
3. Select the appropriate task

## Testing

1. Open browser to `http://localhost:8000`
2. Click "Sign up here"
3. Create account with:
   - Name: John
   - Email: john@test.com
   - Password: password123
4. Start chatting!

## Notes

- Frontend communicates with backend at `http://localhost:3001/api`
- All data is stored in memory (resets on server restart)
- In production, use a real database for persistence
- Passwords should be hashed before storage
- Use HTTPS in production

## Troubleshooting

**Backend won't start:**
- Make sure Node.js is installed: `node --version`
- Install dependencies: `npm install`

**Frontend can't connect to backend:**
- Make sure backend is running on port 3001
- Check CORS is enabled (it is by default)
- Check browser console for errors

**Port already in use:**
- Change port in `server.js` and update `API_URL` in `app.js`
- Or kill the process using the port
