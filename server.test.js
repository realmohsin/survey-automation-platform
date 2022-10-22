const request = require('supertest');
const express = require('express');

// Import the server setup
const server = express();

server.get('/', (request, response) => {
  response.send({ message: 'hello' });
});

describe('Express Server', () => {
  test('GET / should return hello message', async () => {
    const response = await request(server)
      .get('/')
      .expect(200);
    
    expect(response.body).toEqual({ message: 'hello' });
  });

  test('GET / should return JSON content type', async () => {
    const response = await request(server)
      .get('/')
      .expect(200);
    
    expect(response.headers['content-type']).toMatch(/json/);
  });

  test('GET /nonexistent should return 404', async () => {
    await request(server)
      .get('/nonexistent')
      .expect(404);
  });
});
