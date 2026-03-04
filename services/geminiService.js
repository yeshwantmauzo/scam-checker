// services/geminiService.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeText = async (message) => {
    const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        generationConfig: { responseMimeType: "application/json" } 
    });

    const prompt = `
        You are a cybersecurity expert protecting elderly users.
        Analyze this message and determine if it is a scam, suspicious, or safe.
        Message: "${message}"
        
        Return strictly a JSON object with two keys:
        - "status": exactly one of "Safe", "Suspicious", or "Scam".
        - "explanation": A simple, empathetic, one-sentence explanation of why, tailored for an elderly person.
    `;

    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text());
};

module.exports = { analyzeText };