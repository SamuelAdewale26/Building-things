import request from 'supertest';
import app from '../app';
import * as dbHandler from './db-handler';

beforeAll(async () => await dbHandler.connect());
afterEach(async () => await dbHandler.clearDatabase());
afterAll(async () => await dbHandler.closeDatabase());

describe('Matching System', () => {
  it('should create a match when two users like each other', async () => {
    const user1Res = await request(app).post('/api/auth/register').send({
      name: 'User 1', email: 'u1@ex.com', password: 'pw', age: 25, gender: 'male', state: 'Lagos', lga: 'Ikeja'
    });
    const user2Res = await request(app).post('/api/auth/register').send({
      name: 'User 2', email: 'u2@ex.com', password: 'pw', age: 24, gender: 'female', state: 'Lagos', lga: 'Ikeja'
    });
    const t1 = user1Res.body.token;
    const t2 = user2Res.body.token;
    const id1 = user1Res.body._id;
    const id2 = user2Res.body._id;
    await request(app).post(`/api/users/${id2}/like`).set('Authorization', `Bearer ${t1}`);
    const like2Res = await request(app).post(`/api/users/${id1}/like`).set('Authorization', `Bearer ${t2}`);
    expect(like2Res.body.isMatch).toBe(true);
  });
});
