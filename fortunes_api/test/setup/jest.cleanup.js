const fs = require('fs');
const path = require('path');

const fortunesPath = path.join(__dirname, '../../data/fortunes.json');
const backupPath = path.join(__dirname, '../../data/fortunes.backup.json');

module.exports = async () => {
  console.log('Global teardown: Restoring fortunes.json...');
  
  // Restore original fortunes.json from backup
  if (fs.existsSync(backupPath)) {
    const backupData = fs.readFileSync(backupPath, 'utf8');
    fs.writeFileSync(fortunesPath, backupData);
    fs.unlinkSync(backupPath);
  } else {
    // If no backup exists, restore to initial test data
    const testData = [
      { id: 1, fortune: 'You will have a pleasant surprise', lucky_number: 7, spirit_animal: 'red panda' }
    ];
    fs.writeFileSync(fortunesPath, JSON.stringify(testData, null, 2));
  }
  
  console.log('Global teardown: Cleanup complete');
};

