// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import our routes
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running securely.' });
});

// Start Server
app.listen(port, () => {
    console.log(`🚀 Scam Checker backend running on http://localhost:${port}`);
});