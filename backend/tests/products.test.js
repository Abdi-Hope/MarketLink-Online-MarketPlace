const request = require('supertest');
const app = require('../server');
const db = require('../config/db');

// Mock the database
jest.mock('../config/db', () => ({
    query: jest.fn()
}));

describe('Product Controller', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should fetch all products successfully', async () => {
        const mockProducts = [
            { id: 1, name: 'Product 1', price: 100, category_name: 'Electronics' },
            { id: 2, name: 'Product 2', price: 200, category_name: 'Clothing' }
        ];

        db.query.mockResolvedValueOnce([mockProducts]);

        const res = await request(app).get('/api/products');

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(2);
        expect(res.body[0].name).toBe('Product 1');
    });

    it('should fetch a single product by ID', async () => {
        const mockProduct = { id: 1, name: 'Product 1', price: 100, category_name: 'Electronics' };
        
        db.query.mockResolvedValueOnce([[mockProduct]]);

        const res = await request(app).get('/api/products/1');

        expect(res.statusCode).toEqual(200);
        expect(res.body.name).toBe('Product 1');
    });

    it('should return 404 if product not found', async () => {
        db.query.mockResolvedValueOnce([[]]);

        const res = await request(app).get('/api/products/999');

        expect(res.statusCode).toEqual(404);
        expect(res.body.message).toBe('Product not found');
    });
});
