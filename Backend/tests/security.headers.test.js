import request from 'supertest';
import app from '../testApp.js';

describe('Security headers', () => {
  it('should set security headers with helmet', async () => {
    const res = await request(app).get('/api/health');
    expect(res.headers['x-dns-prefetch-control']).toBeDefined();
    expect(res.headers['x-frame-options']).toBeDefined();
    expect(res.headers['x-content-type-options']).toBeDefined();
    // Some Helmet versions set this, some don't
    const xDownload = res.headers['x-download-options'];
    expect(xDownload === undefined || xDownload === 'noopen').toBe(true);
  });

  it('should apply rate limiting after many requests', async () => {
    const attempts = 120;
    let limited = false;
    for (let i = 0; i < attempts; i++) {
      const res = await request(app).get('/api/health');
      if (res.status === 429) {
        limited = true;
        break;
      }
    }
    expect(limited).toBe(true);
  });
});


