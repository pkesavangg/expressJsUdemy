import fs from 'fs';

// Utility function to load JSON file
export const loadJson = (filePath) => {
    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(fileContent);
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.warn(`Configuration file not found at ${filePath}. Falling back to baseConfig.`);
            return null;
        } else {
            console.error(`Error reading configuration file: ${error.message}`);
            throw error;
        }
    }
};


