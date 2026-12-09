import request from 'supertest';
import app from '../app.js';

test('POST /ai/summary should require authentication', async () => {
  const res = await request(app).post('/api/ai/summary').send({ taskId: 'someTaskId' });
  expect(res.statusCode).toEqual(401);
});
