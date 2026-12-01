const express = require('express');

const app = express();

app.use(express.json());

// Homepage route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to SecureFlow!',
        status: 'Application is running successfully'
    });
});

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy'
    });
});

module.exports = app;
