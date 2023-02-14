const request = require('supertest');
const application = require('../index');

describe('Express Server with OAuth and API', () => {
  test('GET /auth/google should initiate OAuth flow', async () => {
    const response = await request(application)
      .get('/auth/google')
      .expect(302);
    
    expect(response.headers.location).toContain('accounts.google.com');
  });

  test('GET /auth/google/callback should handle OAuth callback', async () => {
    const response = await request(application)
      .get('/auth/google/callback')
      .expect(302);
  });

  test('GET /api/current_user should return current user', async () => {
    await request(application)
      .get('/api/current_user')
      .expect(200);
  });

  test('GET /api/logout should handle logout', async () => {
    await request(application)
      .get('/api/logout')
      .expect(200);
  });

  test('GET /nonexistent should return 404', async () => {
    await request(application)
      .get('/nonexistent')
      .expect(404);
  });
});
