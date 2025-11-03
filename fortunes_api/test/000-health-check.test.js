const { describe, it, expect } = require('@jest/globals');
const request = require('supertest');
const { Server } = require('./setup/config');

describe('Health Check', () => {
  const agent = request(Server);

  it('should return Hello World for root endpoint', async () => {
    const response = await agent
      .get('/')
      .expect(200);

    expect(response.text).toBe('Hello World');
  });
});

