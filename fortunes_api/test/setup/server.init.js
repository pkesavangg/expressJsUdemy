const request = require('supertest');
const app = require('../../app');

// Export server instance for use in tests
module.exports = {
  Server: app,
  request: request(app),
};

