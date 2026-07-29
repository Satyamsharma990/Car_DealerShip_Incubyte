import request from 'supertest';
import app from '../app.js';
import User from '../models/user.model.js';
import Purchase from '../models/purchase.model.js';

describe('Purchase API', () => {

  let userToken;
  let adminToken;
  let vehicleId;
  let userId;

  const vehicle = {
    make: 'Toyota',
    model: 'Camry',
    category: 'Sedan',
    price: 30000,
    quantity: 5
  };

  beforeEach(async () => {
    // Normal User
    const userReg = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'User',
        email: 'user@test.com',
        password: 'password123'
      });
    
    userId = userReg.body.data._id;

    const login = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'user@test.com',
        password: 'password123'
      });

    userToken = login.body.data.token;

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

    // Add Vehicle
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(vehicle);
    
    vehicleId = res.body.data._id;
  });

  it('should record a purchase when buying a vehicle', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);

    const purchases = await Purchase.find();
    expect(purchases.length).toBe(1);
    expect(purchases[0].vehicleMake).toBe(vehicle.make);
  });

  it('should return purchase history for a user', async () => {
    await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    const res = await request(app)
      .get('/api/auth/purchases')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].vehicleMake).toBe(vehicle.make);
  });

  it('should return empty purchase history for another user with no purchases', async () => {
    // Normal User 2
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'User2',
        email: 'user2@test.com',
        password: 'password123'
      });

    const login2 = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'user2@test.com',
        password: 'password123'
      });

    const userToken2 = login2.body.data.token;

    await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    const res = await request(app)
      .get('/api/auth/purchases')
      .set('Authorization', `Bearer ${userToken2}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(0);
  });

  it('admin should see all purchases', async () => {
    await request(app)
      .post(`/api/vehicles/${vehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    const res = await request(app)
      .get('/api/auth/purchases/all')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].user).toBeDefined();
    expect(res.body.data[0].user.name).toBe('User');
  });

});
