/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'node',
  clearMocks: true,
  collectCoverage: false,
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
  testMatch: ['**/test/**/*.test.js'],
  setupFilesAfterEnv: ['./test/setup/server.init.js'],
  globalSetup: './test/setup/jest.setup.js',
  globalTeardown: './test/setup/jest.cleanup.js',
  verbose: true,
};

module.exports = config;

