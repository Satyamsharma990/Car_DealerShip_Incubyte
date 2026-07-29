import request from 'supertest';
import app from '../app.js';

describe('Authentication API', () => {

  const user = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
  };

  describe('POST /api/auth/register', () => {

    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send(user);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('User registered successfully');

      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.email).toBe(user.email);
    });

    it('should not register duplicate email', async () => {
      await request(app)
        .post('/api/auth/register')
        .send(user);

      const res = await request(app)
        .post('/api/auth/register')
        .send(user);

      expect(res.statusCode).toBe(409);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('User already exists');
    });

  });

  describe('POST /api/auth/login', () => {

    beforeEach(async () => {
      await request(app)
        .post('/api/auth/register')
        .send(user);
    });

    it('should login successfully', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: user.email,
          password: user.password
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Login successful');

      expect(res.body.data).toHaveProperty('token');
    });

    it('should reject invalid password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: user.email,
          password: 'wrongpassword'
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid email or password');
    });

    it('should reject unknown email', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'unknown@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid email or password');
    });

  });

});