import request from 'supertest';
import app from '../app.js';

test('POST /login should validate credentials before looking up a user', async () => {
  const res = await request(app).post('/api/auth/login').send({});
  expect(res.statusCode).toEqual(400);
});

test('POST /logout should require authentication', async () => {
  const res = await request(app).post('/api/auth/logout');
  expect(res.statusCode).toEqual(401);
});

test('GET /me should require authentication', async () => {
  const res = await request(app).get('/api/auth/me');
  expect(res.statusCode).toEqual(401);
});

test('PUT /me should require authentication', async () => {
  const res = await request(app).put('/api/auth/me').send({ name: 'New Name' });
  expect(res.statusCode).toEqual(401);
});