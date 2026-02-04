const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage
const users = [];
const messages = [];

// ==================== Auth Routes ====================

// Signup
app.post('/api/auth/signup', (req, res) => {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if user exists
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'User already exists' });
    }

    // Create new user
    const user = {
        id: uuidv4(),
        name,
        email,
        password, // In production, hash this!
        createdAt: new Date()
    };

    users.push(user);

    res.json({
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

// Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

// ==================== Message Routes ====================

// Send message
app.post('/api/messages', (req, res) => {
    const { userId, content } = req.body;

    if (!userId || !content) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const message = {
        id: uuidv4(),
        userId,
        content,
        timestamp: new Date(),
        read: false
    };

    messages.push(message);

    res.json({
        success: true,
        message
    });
});

// Get all messages
app.get('/api/messages', (req, res) => {
    res.json({
        success: true,
        messages: messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    });
});

// Get user messages
app.get('/api/messages/:userId', (req, res) => {
    const userMessages = messages.filter(m => m.userId === req.params.userId);

    res.json({
        success: true,
        messages: userMessages
    });
});

// ==================== User Routes ====================

// Get all users
app.get('/api/users', (req, res) => {
    res.json({
        success: true,
        users: users.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email
        }))
    });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json({
        success: true,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

// ==================== Health Check ====================

app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Chat App Backend running on http://localhost:${PORT}`);
    console.log(`Try: http://localhost:${PORT}/api/health`);
});
