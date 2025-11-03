# Testing Guide: How Tests Work in This Node.js Project

## 🎯 What is Testing?

Testing is like having a robot check your code works correctly. Instead of manually clicking buttons in your app, tests automatically:
- Call your API endpoints
- Check if responses are correct
- Verify data is saved/updated properly
- Find bugs before users do

---

## 📦 What is Jest?

**Jest** is a testing framework made by Facebook. Think of it as:
- **Test Runner**: Finds and runs all your test files
- **Assertion Library**: Provides functions to check if things are correct (`expect`, `toBe`, etc.)
- **Test Organizer**: Groups tests with `describe` blocks

When you run `npm test`, Jest:
1. Finds all files matching `**/test/**/*.test.js`
2. Runs them in order
3. Shows you which passed/failed

---

## 🔄 Complete Test Execution Flow

Here's what happens when you run `npm test`:

```
1. Jest starts
   ↓
2. Global Setup (jest.setup.js)
   - Backs up your real data file
   - Creates test data
   ↓
3. Setup Files After Env (server.init.js)
   - Loads your Express app
   - Makes it available to all tests
   ↓
4. For each test file:
   a. beforeEach() runs (if present)
      - Resets data to known state
   b. Test runs
      - Makes HTTP request
      - Checks response
   c. Test completes
   ↓
5. Global Teardown (jest.cleanup.js)
   - Restores your original data
   ↓
6. Jest shows results
```

---

## 📁 File-by-File Breakdown

### 1. `jest.config.js` - The Configuration

```javascript
module.exports = {
  testEnvironment: 'node',           // We're testing Node.js, not browser
  testMatch: ['**/test/**/*.test.js'], // Find all .test.js files in test folder
  globalSetup: './test/setup/jest.setup.js',     // Run ONCE before all tests
  globalTeardown: './test/setup/jest.cleanup.js', // Run ONCE after all tests
  setupFilesAfterEnv: ['./test/setup/server.init.js'], // Run before each test file
};
```

**What it does**: Tells Jest how to run your tests.

---

### 2. `test/setup/jest.setup.js` - Global Setup (Runs ONCE)

```javascript
module.exports = async () => {
  // 1. Backup your real data file
  if (fs.existsSync(fortunesPath)) {
    const originalData = fs.readFileSync(fortunesPath, 'utf8');
    fs.writeFileSync(backupPath, originalData);  // Save copy
  }
  
  // 2. Create test data
  const testData = [
    { id: 1, fortune: '...', lucky_number: 7, spirit_animal: 'red panda' },
    { id: 2, fortune: '...', lucky_number: 3, spirit_animal: 'tiger' },
    { id: 3, fortune: '...', lucky_number: 9, spirit_animal: 'eagle' }
  ];
  
  // 3. Write test data to file
  fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
};
```

**Why it exists**: 
- Protects your real data (backs it up)
- Ensures every test starts with the same data
- Runs **once** before ALL tests (not before each test)

**Real-world analogy**: Like setting up a clean workspace before you start working.

---

### 3. `test/setup/server.init.js` - Server Setup (Runs before each test file)

```javascript
const request = require('supertest');
const app = require('../../app');

module.exports = {
  Server: app,              // Your Express app
  request: request(app),     // SuperTest wrapper around your app
};
```

**What it does**:
- Loads your Express app (`app.js`)
- Wraps it with SuperTest (makes HTTP requests easy)
- Exports it so all tests can use it

**Why SuperTest?**
- Instead of starting a real server on port 3000
- SuperTest lets you test your app without opening ports
- Faster and cleaner for testing

---

### 4. `test/setup/config.js` - Simple Exporter

```javascript
const { Server, request } = require('./server.init');

module.exports = {
  Server,
  request,
};
```

**What it does**: Just re-exports the server. Makes imports cleaner in test files.

---

### 5. `test/01-fortunes-list.test.js` - An Actual Test File

Let's break down this file line by line:

```javascript
// 1. Import Jest functions
const { describe, it, expect, beforeEach } = require('@jest/globals');

// 2. Import SuperTest
const request = require('supertest');

// 3. Import our test utilities
const { Server } = require('./setup/config');
```

**Key Functions Explained**:

#### `describe('GET /fortunes - List All Fortunes', () => { ... })`
- Groups related tests together
- Creates a test suite
- Shows up in test output as a section

#### `beforeEach(() => { ... })`
- Runs **before each** `it()` test in this `describe` block
- Resets data to known state
- Ensures tests don't affect each other

```javascript
beforeEach(() => {
  // Reset data before EACH test
  const testData = [
    { id: 1, fortune: '...', lucky_number: 7, spirit_animal: 'red panda' },
    { id: 2, fortune: '...', lucky_number: 3, spirit_animal: 'tiger' },
    { id: 3, fortune: '...', lucky_number: 9, spirit_animal: 'eagle' }
  ];
  fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
});
```

**Why**: If Test 1 adds a fortune, Test 2 would see it. `beforeEach` prevents this.

#### `it('[FORTUNES_LIST_001] should return all fortunes', async () => { ... })`
- `it()` = Individual test case
- `'[FORTUNES_LIST_001]'` = Test ID (for tracking)
- `'should return all fortunes'` = Human-readable description
- `async () => { ... }` = Test code (can be async)

#### The Actual Test Code:

```javascript
const agent = request(Server);  // Create HTTP client

const response = await agent
  .get('/fortunes')    // Make GET request to /fortunes
  .expect(200);        // Expect HTTP status 200 (OK)

// Assertions - check if response is correct
expect(Array.isArray(response.body)).toBe(true);  // Response should be array
expect(response.body.length).toBeGreaterThan(0);  // Should have items
expect(response.body[0]).toHaveProperty('id');     // First item has 'id'
```

**What's happening**:
1. `agent.get('/fortunes')` → Makes HTTP GET request
2. `.expect(200)` → Checks status code is 200
3. `expect(...)` → Checks response data is correct

#### Assertions Explained:

```javascript
expect(actualValue).toBe(expectedValue)
expect(actualValue).toBeGreaterThan(number)
expect(actualValue).toHaveProperty('key')
expect(typeof actualValue).toBe('string')
```

**Real-world analogy**: 
- `expect()` = "I expect this to be..."
- `toBe()` = "equal to..."
- `toHaveProperty()` = "have this property..."

---

### 6. `test/setup/jest.cleanup.js` - Global Teardown (Runs ONCE)

```javascript
module.exports = async () => {
  // Restore original data from backup
  if (fs.existsSync(backupPath)) {
    const backupData = fs.readFileSync(backupPath, 'utf8');
    fs.writeFileSync(fortunesPath, backupData);  // Restore original
    fs.unlinkSync(backupPath);  // Delete backup
  }
};
```

**What it does**: 
- Runs **once** after ALL tests finish
- Restores your original data file
- Cleans up test artifacts

**Why**: You don't want test data in your real file!

---

## 🔍 Complete Example: Following One Test

Let's trace what happens when Jest runs `test/01-fortunes-list.test.js`:

### Step 1: Jest starts
```
$ npm test
```

### Step 2: Global Setup runs (jest.setup.js)
```
✅ Backed up data/fortunes.json → data/fortunes.backup.json
✅ Created test data: 3 fortunes
✅ Wrote test data to data/fortunes.json
```

### Step 3: Server Setup runs (server.init.js)
```
✅ Loaded app.js
✅ Created SuperTest wrapper
✅ Made Server available to tests
```

### Step 4: Test file runs (01-fortunes-list.test.js)

#### Before first test:
```
✅ beforeEach() runs
   → Reset data/fortunes.json to 3 test fortunes
```

#### Test 1: `[FORTUNES_LIST_001] should return all fortunes`
```
1. agent.get('/fortunes') → HTTP GET request
2. Express receives request
3. Express reads data/fortunes.json
4. Express returns JSON array
5. .expect(200) → ✅ Status is 200
6. expect(Array.isArray(...)) → ✅ Is array
7. expect(length > 0) → ✅ Has items
8. expect(has 'id') → ✅ Has id property
✅ TEST PASSES
```

#### Before second test:
```
✅ beforeEach() runs again
   → Reset data/fortunes.json (in case Test 1 modified it)
```

#### Test 2: `[FORTUNES_LIST_002] should return correct fortune structure`
```
1. agent.get('/fortunes') → HTTP GET request
2. Express receives request
3. Express reads data/fortunes.json
4. Express returns JSON array
5. expect(typeof id === 'number') → ✅ Correct type
6. expect(typeof fortune === 'string') → ✅ Correct type
✅ TEST PASSES
```

### Step 5: Global Teardown runs (jest.cleanup.js)
```
✅ Restored data/fortunes.json from backup
✅ Deleted backup file
```

### Step 6: Results shown
```
PASS test/01-fortunes-list.test.js
  GET /fortunes - List All Fortunes
    ✓ [FORTUNES_LIST_001] should return all fortunes (14 ms)
    ✓ [FORTUNES_LIST_002] should return correct fortune structure (2 ms)
```

---

## 🧪 SuperTest: Making HTTP Requests

**SuperTest** lets you test HTTP endpoints without starting a real server.

### Without SuperTest (manual way):
```javascript
// Would need to:
// 1. Start server on port 3000
// 2. Use fetch() or axios
// 3. Deal with async timing
// 4. Clean up server after

const response = await fetch('http://localhost:3000/fortunes');
```

### With SuperTest (our way):
```javascript
const request = require('supertest');
const { Server } = require('./setup/config');

const response = await request(Server)
  .get('/fortunes')
  .expect(200);
```

**Benefits**:
- No port conflicts
- Faster (no network overhead)
- Easier to test
- Automatically handles async

---

## 📊 Test Structure Pattern

Every test file follows this pattern:

```javascript
describe('API Endpoint Name', () => {
  const agent = request(Server);
  
  beforeEach(() => {
    // Reset data
  });
  
  it('[TEST_ID] should do something', async () => {
    // 1. Make request
    const response = await agent
      .get('/endpoint')
      .expect(200);
    
    // 2. Check response
    expect(response.body).toBe(...);
  });
});
```

---

## 🎓 Key Concepts Summary

### 1. **Test Isolation**
- Each test should be independent
- `beforeEach()` ensures clean state
- Tests shouldn't rely on other tests

### 2. **Arrange-Act-Assert Pattern**
```javascript
// Arrange: Set up test data
beforeEach(() => { /* reset data */ });

// Act: Do the thing being tested
const response = await agent.get('/fortunes');

// Assert: Check the result
expect(response.status).toBe(200);
```

### 3. **Test Naming**
- `describe()` → What feature/endpoint
- `it()` → What specific behavior
- Test ID → For tracking/debugging

### 4. **Assertions**
- `expect(actual).toBe(expected)` → Exact match
- `expect(actual).toHaveProperty('key')` → Has property
- `expect(actual).toBeGreaterThan(number)` → Comparison

---

## 🚀 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (reruns on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

---

## 💡 Common Test Scenarios

### Testing Success Cases:
```javascript
it('should return 200 and correct data', async () => {
  const response = await agent
    .get('/fortunes/1')
    .expect(200);
  
  expect(response.body.id).toBe(1);
});
```

### Testing Error Cases:
```javascript
it('should return 404 for non-existent ID', async () => {
  const response = await agent
    .get('/fortunes/999')
    .expect(404);
  
  expect(response.body.error).toBe('Fortune not found');
});
```

### Testing POST Requests:
```javascript
it('should create new fortune', async () => {
  const newFortune = {
    fortune: 'Test fortune',
    lucky_number: 5,
    spirit_animal: 'dolphin'
  };
  
  const response = await agent
    .post('/fortunes')
    .send(newFortune)
    .expect(200);
  
  expect(response.body.id).toBeDefined();
  expect(response.body.fortune).toBe(newFortune.fortune);
});
```

---

## 🔧 Debugging Tests

If a test fails, Jest shows:
- Which test failed
- What was expected vs what was received
- Line number where it failed

Example failure:
```
Expected: 2
Received: 3

at Object.toBe (test/04-fortunes-create.test.js:30:30)
```

This means:
- Line 30 in `04-fortunes-create.test.js`
- Expected value 2, got 3
- The assertion `expect(...).toBe(2)` failed

---

## ✅ Best Practices

1. **One assertion per test** (when possible)
2. **Descriptive test names** - What should happen?
3. **Test edge cases** - Empty data, invalid input, etc.
4. **Keep tests fast** - Don't do unnecessary work
5. **Use beforeEach** - Keep tests isolated
6. **Test IDs** - Use `[FORTUNES_XXX_XXX]` format for tracking

---

## 🎯 Summary

**Testing Flow**:
1. Jest finds test files
2. Global setup prepares environment
3. Each test file runs
4. beforeEach resets data
5. Test makes HTTP request
6. Assertions check response
7. Global teardown cleans up

**Key Files**:
- `jest.config.js` → Configuration
- `jest.setup.js` → Prepare test environment
- `jest.cleanup.js` → Clean up after tests
- `server.init.js` → Load Express app
- `*.test.js` → Actual tests

**Testing = Automated Code Checking**
- You write code that checks your code
- Jest runs it automatically
- You see if everything works correctly

---

Now you understand how tests work! 🎉

