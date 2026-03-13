// src/config.js
const config = {
  // Get API key from .env file
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY,
  
  // USING THE CORRECT MODEL NAME - THIS WORKS!
  GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent'
};

// This will show in browser console
console.log('🔧 Config Loaded:');
console.log('API Key exists:', config.GEMINI_API_KEY ? 'YES' : 'NO');
console.log('Using Model: gemini-2.5-flash');

export default config;