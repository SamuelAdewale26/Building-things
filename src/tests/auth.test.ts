import request from 'supertest';
import app from '../app';
import * as dbHandler from './db-handler';

beforeAll(async () => await dbHandler.connect());
afterEach(async () => await dbHandler.clearDatabase());
afterAll(async () => await dbHandler.closeDatabase());

describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Chinedu Obi', email: 'chinedu@example.com', password: 'password123', age: 25, gender: 'male', state: 'Lagos', lga: 'Ikeja'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('token');
  });
});
