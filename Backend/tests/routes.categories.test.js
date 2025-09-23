import request from 'supertest';
import app from '../testApp.js';

describe('Category routes', () => {
  it('GET /api/simple-categories returns static categories', async () => {
    const res = await request(app).get('/api/simple-categories?navId=test-nav');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.count).toBeGreaterThan(0);
    expect(Array.isArray(res.body.categories)).toBe(true);
    expect(res.body.categories[0]).toHaveProperty('_id');
    expect(res.body.categories[0]).toHaveProperty('title');
  });

  it('GET /api/test-categories returns test categories', async () => {
    const res = await request(app).get('/api/test-categories');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.categories)).toBe(true);
  });
});


