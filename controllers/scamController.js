// controllers/scamController.js
const db = require('../config/db');
const geminiService = require('../services/geminiService');

const checkMessage = async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Please provide a message to check.' });
        }

        // 1. Get answer from Gemini Service
        const aiData = await geminiService.analyzeText(message);

        // 2. Save to Database
        const insertQuery = `
            INSERT INTO scam_logs (submission_type, gemini_status, explanation)
            VALUES ($1, $2, $3)
        `;
        await db.query(insertQuery, ['text', aiData.status, aiData.explanation]);

        // 3. Send response back to user
        res.json(aiData);

    } catch (error) {
        console.error('❌ Error analyzing message:', error);
        res.status(500).json({ error: 'Something went wrong while checking the message.' });
    }
};

module.exports = { checkMessage };