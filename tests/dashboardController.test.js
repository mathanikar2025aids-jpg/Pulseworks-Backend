import request from 'supertest';
import app from '../app.js';

test('GET /dashboard should require authentication', async () => {
  const res = await request(app).get('/api/dashboard');
  expect(res.statusCode).toEqual(401);
});

test('GET /activity should require authentication', async () => {
  const res = await request(app).get('/api/activity');
  expect(res.statusCode).toEqual(401);
});
