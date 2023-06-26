const request = require('supertest');
const application = require('../index');

describe('Express Server with OAuth, API, Billing, Surveys, Webhooks and Production Setup', () => {
  test('GET /auth/google should initiate OAuth flow', async () => {
    const response = await request(application)
      .get('/auth/google')
      .expect(302);
    
    expect(response.headers.location).toContain('accounts.google.com');
  });

  test('GET /auth/google/callback should handle OAuth callback and redirect', async () => {
    const response = await request(application)
      .get('/auth/google/callback')
      .expect(302);
    
    expect(response.headers.location).toBe('/surveys');
  });

  test('GET /api/current_user should return current user', async () => {
    await request(application)
      .get('/api/current_user')
      .expect(200);
  });

  test('GET /api/logout should handle logout and redirect', async () => {
    const response = await request(application)
      .get('/api/logout')
      .expect(302);
    
    expect(response.headers.location).toBe('/');
  });

  test('POST /api/stripe should require authentication', async () => {
    await request(application)
      .post('/api/stripe')
      .send({ id: 'test_token' })
      .expect(401);
  });

  test('GET /api/surveys/:surveyId/:choice should return thank you message', async () => {
    const response = await request(application)
      .get('/api/surveys/123/yes')
      .expect(200);
    
    expect(response.text).toBe('Thanks for voting!');
  });

  test('POST /api/surveys/webhooks should process webhook data', async () => {
    await request(application)
      .post('/api/surveys/webhooks')
      .send([{ email: 'test@example.com', url: 'http://localhost:3000/api/surveys/123/yes' }])
      .expect(200);
  });

  test('POST /api/surveys should require authentication', async () => {
    await request(application)
      .post('/api/surveys')
      .send({ title: 'Test Survey', subject: 'Test', body: 'Test body', recipients: 'test@example.com' })
      .expect(401);
  });

  test('GET /nonexistent should return 404', async () => {
    await request(application)
      .get('/nonexistent')
      .expect(404);
  });
});
