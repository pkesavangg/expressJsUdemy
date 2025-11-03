const { describe, it, expect, beforeEach } = require('@jest/globals');
const request = require('supertest');
const fs = require('fs');
const path = require('path');
const { Server } = require('./setup/config');

describe('POST /fortunes - Create New Fortune', () => {
  const agent = request(Server);
  const fortunesPath = path.join(__dirname, '../data/fortunes.json');

  beforeEach(() => {
    const testData = [
      { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' }
    ];
    fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  });

  it('[FORTUNES_CREATE_001] should create a new fortune with all fields', async () => {
    const newFortune = {
      fortune: 'Success is a journey, not a destination',
      lucky_number: 5,
      spirit_animal: 'dolphin'
    };

    const response = await agent
      .post('/fortunes')
      .send(newFortune)
      .expect(200);

    expect(response.body.id).toBe(2);
    expect(response.body.fortune).toBe(newFortune.fortune);
    expect(response.body.lucky_number).toBe(newFortune.lucky_number);
    expect(response.body.spirit_animal).toBe(newFortune.spirit_animal);

    // Verify it was saved to file
    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    expect(savedData.length).toBe(2);
    expect(savedData[1].id).toBe(2);
  });

  it('[FORTUNES_CREATE_002] should increment ID correctly', async () => {
    const fortune1 = {
      fortune: 'First fortune',
      lucky_number: 1,
      spirit_animal: 'cat'
    };

    const fortune2 = {
      fortune: 'Second fortune',
      lucky_number: 2,
      spirit_animal: 'dog'
    };

    const response1 = await agent.post('/fortunes').send(fortune1).expect(200);
    expect(response1.body.id).toBe(2);

    const response2 = await agent.post('/fortunes').send(fortune2).expect(200);
    expect(response2.body.id).toBe(3);
  });

  it('[FORTUNES_CREATE_003] should persist fortune to file', async () => {
    const newFortune = {
      fortune: 'Test persistence',
      lucky_number: 10,
      spirit_animal: 'lion'
    };

    await agent.post('/fortunes').send(newFortune).expect(200);

    const savedData = JSON.parse(fs.readFileSync(fortunesPath, 'utf8'));
    const createdFortune = savedData.find(f => f.id === 2);
    expect(createdFortune).toBeDefined();
    expect(createdFortune.fortune).toBe(newFortune.fortune);
  });
});

