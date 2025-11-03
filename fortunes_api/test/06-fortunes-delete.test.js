const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('DELETE /fortunes/:id - Delete Fortune', () => {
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

  it('[FORTUNES_DELETE_001] should delete existing fortune', async () => {
    const response = await agent
      .delete('/fortunes/2')
      .expect(200);

    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toBe('Fortune deleted successfully');

    // Verify deletion from file
    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    expect(savedData.length).toBe(2);
    expect(savedData.find(f => f.id === 2)).toBeUndefined();
  });

  it('[FORTUNES_DELETE_002] should return 404 for non-existent ID', async () => {
    const response = await agent
      .delete('/fortunes/999')
      .expect(404);

    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('Fortune not found');
  });

  it('[FORTUNES_DELETE_003] should not affect other fortunes', async () => {
    await agent.delete('/fortunes/2').expect(200);

    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    expect(savedData.find(f => f.id === 1)).toBeDefined();
    expect(savedData.find(f => f.id === 3)).toBeDefined();
  });

  it('[FORTUNES_DELETE_004] should allow deleting multiple fortunes', async () => {
    await agent.delete('/fortunes/1').expect(200);
    await agent.delete('/fortunes/3').expect(200);

    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    expect(savedData.length).toBe(1);
    expect(savedData[0].id).toBe(2);
  });
});

