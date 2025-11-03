const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('PUT /fortunes/:id - Update Fortune', () => {
  const agent = request(Server);
  const fortunesPath = path.join(__dirname, '../data/fortunes.json');

  beforeEach(() => {
    const testData = [
      { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' },
      { id: 2, fortune: 'A journey of a thousand miles begins with a single step', lucky_number: 3, spirit_animal: 'tiger' }
    ];
    fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  });

  it('[FORTUNES_UPDATE_001] should update existing fortune', async () => {
    const updateData = {
      fortune: 'Updated fortune text',
      lucky_number: 11,
      spirit_animal: 'phoenix'
    };

    const response = await agent
      .put('/fortunes/1')
      .send(updateData)
      .expect(200);

    expect(response.body.id).toBe(1);
    expect(response.body.fortune).toBe(updateData.fortune);
    expect(response.body.lucky_number).toBe(updateData.lucky_number);
    expect(response.body.spirit_animal).toBe(updateData.spirit_animal);

    // Verify persistence
    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    const updatedFortune = savedData.find(f => f.id === 1);
    expect(updatedFortune.fortune).toBe(updateData.fortune);
  });

  it('[FORTUNES_UPDATE_002] should return 404 for non-existent ID', async () => {
    const updateData = {
      fortune: 'This should not work',
      lucky_number: 99,
      spirit_animal: 'unicorn'
    };

    const response = await agent
      .put('/fortunes/999')
      .send(updateData)
      .expect(404);

    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('Fortune not found');
  });

  it('[FORTUNES_UPDATE_003] should update only specified fields', async () => {
    const originalData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    const originalFortune = originalData.find(f => f.id === 2);

    const updateData = {
      fortune: 'New fortune text',
      lucky_number: originalFortune.lucky_number,
      spirit_animal: originalFortune.spirit_animal
    };

    const response = await agent
      .put('/fortunes/2')
      .send(updateData)
      .expect(200);

    expect(response.body.fortune).toBe(updateData.fortune);
    expect(response.body.lucky_number).toBe(originalFortune.lucky_number);
    expect(response.body.spirit_animal).toBe(originalFortune.spirit_animal);
  });

  it('[FORTUNES_UPDATE_004] should not affect other fortunes', async () => {
    const updateData = {
      fortune: 'Updated first fortune',
      lucky_number: 1,
      spirit_animal: 'cat'
    };

    await agent.put('/fortunes/1').send(updateData).expect(200);

    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    const unchangedFortune = savedData.find(f => f.id === 2);
    expect(unchangedFortune.fortune).toBe('A journey of a thousand miles begins with a single step');
  });
});

