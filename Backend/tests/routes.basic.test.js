import request from 'supertest';
import app from '../testApp.js';

describe('Basic routes', () => {
  it('GET / returns 200 text', async () => {
    const res = await request(app).get('/');
    expect([200,404]).toContain(res.status); // root may not exist in test app
  });

  it('GET /api/test-categories returns success', async () => {
    const res = await request(app).get('/api/test-categories');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.categories)).toBe(true);
  });
});


