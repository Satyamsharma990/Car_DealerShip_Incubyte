import request from 'supertest';
import app from '../app.js';

describe('Authentication API', () => {
  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Satyam',
        email: 'satyam@test.com',
        password: 'password123'
      });

    expect(response.statusCode).toBe(201);
  });
});