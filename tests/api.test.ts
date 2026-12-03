import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';

const app = createApp(loadConfig({ AI_EXECUTION_MODE: 'mock' }));

describe('API en modo mock', () => {
  it('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.mode).toBe('mock');
  });

  it('POST /api/v1/ask responde con la fixture', async () => {
    const res = await request(app)
      .post('/api/v1/ask')
      .send({ question: '¿Qué es una API?' });
    expect(res.status).toBe(200);
    expect(res.body.data.mode).toBe('mock');
    expect(res.body.meta.requestId).toBeTruthy();
  });

  it('pregunta inválida devuelve 400 sin tumbar el servidor', async () => {
    const res = await request(app).post('/api/v1/ask').send({ question: 'a' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('ruta inexistente devuelve 404', async () => {
    const res = await request(app).get('/nada');
    expect(res.status).toBe(404);
  });
});
