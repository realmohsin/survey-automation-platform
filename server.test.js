const request = require('supertest');
const server = require('./index');

describe('Express Server with OAuth', () => {
  test('GET /auth/google should initiate OAuth flow', async () => {
    const response = await request(server)
      .get('/auth/google')
      .expect(302);
    
    expect(response.headers.location).toContain('accounts.google.com');
  });

  test('GET /auth/google/callback should handle OAuth callback', async () => {
    const response = await request(server)
      .get('/auth/google/callback')
      .expect(302);
  });

  test('GET /nonexistent should return 404', async () => {
    await request(server)
      .get('/nonexistent')
      .expect(404);
  });
});
