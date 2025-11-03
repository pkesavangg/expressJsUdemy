const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('GET /fortunes - List All Fortunes', () => {
  const agent = request(Server);
  const fortunesPath = path.join(__dirname, '../data/fortunes.json');

  beforeEach(() => {
    // Reset to test data before each test
    const testData = [
      { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' },
      { id: 2, fortune: 'A journey of a thousand miles begins with a single step', lucky_number: 3, spirit_animal: 'tiger' },
      { id: 3, fortune: 'Great things never come from comfort zones', lucky_number: 9, spirit_animal: 'eagle' }
    ];
    fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  });

  it('[FORTUNES_LIST_001] should return all fortunes', async () => {
    const response = await agent
      .get('/fortunes')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('id');
    expect(response.body[0]).toHaveProperty('fortune');
    expect(response.body[0]).toHaveProperty('lucky_number');
    expect(response.body[0]).toHaveProperty('spirit_animal');
  });

  it('[FORTUNES_LIST_002] should return correct fortune structure', async () => {
    const response = await agent
      .get('/fortunes')
      .expect(200);

    const fortune = response.body[0];
    expect(typeof fortune.id).toBe('number');
    expect(typeof fortune.fortune).toBe('string');
    expect(typeof fortune.lucky_number).toBe('number');
    expect(typeof fortune.spirit_animal).toBe('string');
  });
});

