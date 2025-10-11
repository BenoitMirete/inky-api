const express = require('express');

const app = express();

// Simple welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Inky API! 🎨',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Simple health endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime()
  });
});

module.exports = app;
