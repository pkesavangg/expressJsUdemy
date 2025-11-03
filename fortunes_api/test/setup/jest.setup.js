const fs = require('fs');
const path = require('path');

const fortunesPath = path.join(__dirname, '../../data/fortunes.json');
const backupPath = path.join(__dirname, '../../data/fortunes.backup.json');

module.exports = async () => {
  console.log('Global setup: Backing up fortunes.json...');
  
  // Backup original fortunes.json if it exists
  if (fs.existsSync(fortunesPath)) {
    const originalData = fs.readFileSync(fortunesPath, 'utf8');
    fs.writeFileSync(backupPath, originalData);
  }
  
  // Initialize test data
  const testData = [
    { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' },
    { id: 2, fortune: 'A journey of a thousand miles begins with a single step', lucky_number: 3, spirit_animal: 'tiger' },
    { id: 3, fortune: 'Great things never come from comfort zones', lucky_number: 9, spirit_animal: 'eagle' }
  ];
  
  fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  console.log('Global setup: Test data initialized');
};

