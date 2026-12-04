const express = require('express');

const app = express();

app.use(express.json());

// Intentionally missing security headers for DAST practice
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to SecureFlow DAST Lab',
        security: 'Vulnerable test application'
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy'
    });
});

const PORT = 3001;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vulnerable DAST lab running on port ${PORT}`);
});
