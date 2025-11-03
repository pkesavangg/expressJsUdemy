/**
 * Path to the base folder of the application from 'src
 */
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// To get absolute path for src folder
// navigates two directories up from the current file location
export const BASE_FOLDER_PATH = path.resolve(__dirname, '../../') + '/';


