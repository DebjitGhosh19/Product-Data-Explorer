import request from 'supertest';
import express from 'express';
import cors from 'cors';

import app from '../testApp.js';

describe('Health endpoint', () => {
  it('returns 200 and status OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});


