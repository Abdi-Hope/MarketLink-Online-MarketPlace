const request = require('supertest');
const app = require('../server');
const db = require('../config/db');
const sendEmail = require('../utils/sendEmail');

// Mock the database
jest.mock('../config/db', () => ({
    query: jest.fn()
}));

// Mock the email utility
jest.mock('../utils/sendEmail', () => jest.fn());

describe('Auth Controller - Registration', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should register a new user successfully', async () => {
        // Mock db.query to return no existing user
        db.query.mockResolvedValueOnce([[]]); 
        
        // Mock db.query for user insertion
        db.query.mockResolvedValueOnce([{ insertId: 1 }]);

        // Mock sendEmail to succeed
        sendEmail.mockResolvedValueOnce(true);

        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
                role: 'user'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('success', true);
        expect(res.body.message).toMatch(/Registration successful/);
        
        // Verify database calls
        expect(db.query).toHaveBeenCalledWith(
            expect.stringContaining('SELECT * FROM users WHERE email = ?'),
            ['test@example.com']
        );
        expect(db.query).toHaveBeenCalledWith(
            expect.stringContaining('INSERT INTO users'),
            expect.any(Array)
        );
        
        // Verify email call
        expect(sendEmail).toHaveBeenCalled();
    });

    it('should fail if required fields are missing', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test User'
                // email and password missing
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('Please add all fields');
    });

    it('should fail if user already exists', async () => {
        // Mock db.query to return an existing user
        db.query.mockResolvedValueOnce([[{ id: 1, email: 'test@example.com' }]]);

        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123'
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.message).toBe('User already exists');
    });
});
