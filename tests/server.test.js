const request = require('supertest');
const server = require('../index');

describe('Express Server with OAuth, API and Billing', () => {
  test('GET /auth/google should initiate OAuth flow', async () => {
    const response = await request(server)
      .get('/auth/google')
      .expect(302);
    
    expect(response.headers.location).toContain('accounts.google.com');
  });

  test('GET /auth/google/callback should handle OAuth callback and redirect', async () => {
    const response = await request(server)
      .get('/auth/google/callback')
      .expect(302);
    
    expect(response.headers.location).toBe('/surveys');
  });

  test('GET /api/current_user should return current user', async () => {
    await request(server)
      .get('/api/current_user')
      .expect(200);
  });

  test('GET /api/logout should handle logout and redirect', async () => {
    const response = await request(server)
      .get('/api/logout')
      .expect(302);
    
    expect(response.headers.location).toBe('/');
  });

  test('POST /api/stripe should require authentication', async () => {
    await request(server)
      .post('/api/stripe')
      .send({ id: 'test_token' })
      .expect(401);
  });

  test('GET /nonexistent should return 404', async () => {
    await request(server)
      .get('/nonexistent')
      .expect(404);
  });
});
