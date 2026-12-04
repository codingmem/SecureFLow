
const express = require('express');

const app = express();

app.use(express.json());

// Hide the Express framework information
app.disable('x-powered-by');

// Apply security headers to every response
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');

    res.setHeader(
        'Content-Security-Policy',
        "default-src 'none'; script-src 'none'; style-src 'none'; img-src 'none'; connect-src 'none'; font-src 'none'; object-src 'none'; media-src 'none'; frame-src 'none'; worker-src 'none'; manifest-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
    );

    res.setHeader(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=()'
    );

    res.setHeader(
        'Cross-Origin-Resource-Policy',
        'same-origin'
    );

    res.setHeader('Cache-Control', 'no-store');

    res.setHeader(
        'Referrer-Policy',
        'strict-origin-when-cross-origin'
    );

    next();
});

// Homepage route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to SecureFlow DAST Lab',
        security: 'Remediated test application'
    });
});

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy'
    });
});

const PORT = 3001;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Remediated DAST lab running on port ${PORT}`);
});
