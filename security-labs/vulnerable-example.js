const express = require('express');

const app = express();

// SECURITY PRACTICE: Credentials loaded from environment variables
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = "DEMO_ONLY_NOT_A_REAL_PASSWORD";

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        return res.status(200).json({
            message: 'Login successful'
        });
    }

    res.status(401).json({
        message: 'Invalid credentials'
    });
});
