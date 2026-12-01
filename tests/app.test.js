const request = require('supertest');
const app = require('../src/app');

describe('SecureFlow API Tests', () => {

    test('GET / should return the welcome message', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            message: 'Welcome to SecureFlow!',
            status: 'Application is running successfully'
        });
    });

    test('GET /health should return healthy status', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            status: 'healthy'
        });
    });

});
