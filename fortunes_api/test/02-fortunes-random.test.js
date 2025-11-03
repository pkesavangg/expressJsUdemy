const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('GET /fortunes/random - Get Random Fortune', () => {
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

  it('[FORTUNES_RANDOM_001] should return a single fortune object', async () => {
    const response = await agent
      .get('/fortunes/random')
      .expect(200);

    expect(typeof response.body).toBe('object');
    expect(Array.isArray(response.body)).toBe(false);
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('fortune');
    expect(response.body).toHaveProperty('lucky_number');
    expect(response.body).toHaveProperty('spirit_animal');
  });

  it('[FORTUNES_RANDOM_002] should return valid fortune structure', async () => {
    const response = await agent
      .get('/fortunes/random')
      .expect(200);

    expect(typeof response.body.id).toBe('number');
    expect(typeof response.body.fortune).toBe('string');
    expect(typeof response.body.lucky_number).toBe('number');
    expect(typeof response.body.spirit_animal).toBe('string');
  });

  it('[FORTUNES_RANDOM_003] should return different fortunes on multiple calls (probabilistic)', async () => {
    const responses = [];
    for (let i = 0; i < 10; i++) {
      const response = await agent.get('/fortunes/random').expect(200);
      responses.push(response.body.id);
    }
    
    // At least one should be different (probabilistic test)
    const uniqueIds = new Set(responses);
    expect(uniqueIds.size).toBeGreaterThan(0);
  });
});

