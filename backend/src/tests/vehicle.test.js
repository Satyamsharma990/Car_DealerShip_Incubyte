import request from 'supertest';
import app from '../app.js';
import User from '../models/user.model.js';

describe('Vehicle API', () => {

  let token;
  let adminToken;
  let vehicleId;

  const vehicle = {
    make: 'Toyota',
    model: 'Fortuner',
    category: 'SUV',
    price: 4500000,
    quantity: 5
  };

  beforeEach(async () => {

    // Normal User
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'User',
        email: 'user@test.com',
        password: 'password123'
      });

    const login = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'user@test.com',
        password: 'password123'
      });

    token = login.body.data.token;

    // Admin User
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Admin',
        email: 'admin@test.com',
        password: 'password123'
      });

    await User.findOneAndUpdate(
      { email: 'admin@test.com' },
      { role: 'admin' }
    );

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'password123'
      });

    adminToken = adminLogin.body.data.token;
  });

  it('should add a vehicle', async () => {

    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    expect(res.statusCode).toBe(201);

    vehicleId = res.body.data._id;
  });

  it('should get all vehicles', async () => {

    await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    const res = await request(app)
      .get('/api/vehicles')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should search vehicle by make', async () => {

    await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    const res = await request(app)
      .get('/api/vehicles/search?make=Toyota')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('should purchase vehicle', async () => {

    const add = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    vehicleId = add.body.data._id;

    const res = await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.quantity).toBe(4);
  });

  it('should not purchase when quantity is zero', async () => {

    const add = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        ...vehicle,
        quantity: 0
      });

    vehicleId = add.body.data._id;

    const res = await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(400);
  });

  it('should restock vehicle', async () => {

    const add = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    vehicleId = add.body.data._id;

    const res = await request(app)
      .post(`/api/vehicles/${vehicleId}/restock`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        quantity: 5
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.quantity).toBe(10);
  });

  it('should delete vehicle', async () => {

    const add = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);

    vehicleId = add.body.data._id;

    const res = await request(app)
      .delete(`/api/vehicles/${vehicleId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
  });

});