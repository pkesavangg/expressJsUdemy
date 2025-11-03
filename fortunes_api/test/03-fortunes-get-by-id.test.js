const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('GET /fortunes/:id - Get Fortune By ID', () => {
  const agent = request(Server);
  const fortunesPath = path.join(__dirname, '../data/fortunes.json');

  beforeEach(() => {
    const testData = [
      { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' },
      { id: 2, fortune: 'A journey of a thousand miles begins with a single step', lucky_number: 3, spirit_animal: 'tiger' },
      { id: 3, fortune: 'Great things never come from comfort zones', lucky_number: 9, spirit_animal: 'eagle' }
    ];
    fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  });

  it('[FORTUNES_GET_001] should return fortune for valid ID', async () => {
    const response = await agent
      .get('/fortunes/1')
      .expect(200);

    expect(response.body.id).toBe(1);
    expect(response.body.fortune).toBe('You will have a pleasant surprise');
    expect(response.body.lucky_number).toBe(7);
    expect(response.body.spirit_animal).toBe('red panda');
  });

  it('[FORTUNES_GET_002] should return 404 for non-existent ID', async () => {
    const response = await agent
      .get('/fortunes/999')
      .expect(404);

    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('Fortune not found');
  });

  it('[FORTUNES_GET_003] should return 404 for invalid ID format', async () => {
    const response = await agent
      .get('/fortunes/invalid')
      .expect(404);

    expect(response.body).toHaveProperty('error');
  });

  it('[FORTUNES_GET_004] should return correct fortune for different IDs', async () => {
    const response1 = await agent.get('/fortunes/2').expect(200);
    expect(response1.body.id).toBe(2);

    const response2 = await agent.get('/fortunes/3').expect(200);
    expect(response2.body.id).toBe(3);
  });
});

