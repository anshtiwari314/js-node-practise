require('dotenv').config();
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// In-memory user database (Use a real DB like MongoDB/PostgreSQL in production)
const users = [];

// Fallback secret if .env is missing (Always use .env in production!)
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_key';
const PORT = process.env.PORT || 3000;

// 1. REGISTER ROUTE
app.post('/api/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        // Check if user already exists
        const userExists = users.find(u => u.username === username);
        if (userExists) {
            return res.status(400).json({ error: 'Username already taken' });
        }

        // Hash the password securely
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Save user
        const newUser = { id: Date.now(), username, password: hashedPassword };
        users.push(newUser);

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Server error during registration' });
    }
});

// 2. LOGIN ROUTE
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Find user
        const user = users.find(u => u.username === username);
        if (!user) {
            return res.status(400).json({ error: 'Invalid username or password' });
        }

        // Check password match
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid username or password' });
        }

        // Generate JWT Token (Expires in 1 hour)
        const token = jwt.sign(
            { userId: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ error: 'Server error during login' });
    }
});

// 3. AUTHENTICATION MIDDLEWARE
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    // Expecting header format: "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access denied. Token missing.' });
    }

    try {
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified; // Attach user payload to request
        next();
    } catch (error) {
        res.status(403).json({ error: 'Invalid or expired token' });
    }
};

// 4. PROTECTED ROUTE
app.get('/api/dashboard', authenticateToken, (req, res) => {
    res.json({
        message: `Welcome to your private dashboard, ${req.user.username}!`,
        secretData: "Here is your highly secure, protected data."
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
