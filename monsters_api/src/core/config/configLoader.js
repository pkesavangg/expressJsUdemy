import path from 'path';
import { loadJson } from '../util/common.util.js';
import { BASE_FOLDER_PATH } from './app.config.js';

// base config to return if no config file is found in non-production env
const baseConfig = {
	port: 3000,
	appName: 'Monsters API',
	appVersion: '1.0.0',
	env: process.env.NODE_ENV || 'development',
	db: {
		host: 'localhost',
		port: 5434,
		database: 'demo',
		user: 'postgres',
		password: 'kesavan31098',
	},
	publicPaths: ['/health-check', '/swagger.json', '/api-docs', '/favicon.ico'],
};

// Utility function to deeply merge two objects
const deepMerge = (target, source) => {
	for (const key of Object.keys(source)) {
		if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
			target[key] = target[key] || {};
			deepMerge(target[key], source[key]);
		} else {
			target[key] = source[key];
		}
	}
	return target;
};

// Load app name and version from package.json
const loadAppMetadata = () => {
	const packageJsonPath = path.resolve(BASE_FOLDER_PATH, '../package.json');
	try {
		const packageJson = loadJson(packageJsonPath);
		if (packageJson) {
			return {
				appName: packageJson.appName || 'Monsters API',
				appVersion: packageJson.version || '1.0.0'
			};
		}
	} catch (error) {
		console.warn(`Failed to load package.json: ${error.message}`);
	}
	return {
		appName: 'Monsters API',
		appVersion: '1.0.0'
	};
};

// Load configuration
export const AppConfig = (() => {
	const appMetadata = loadAppMetadata();

	// Loading configuration from configuration
	const configFilePath = path.resolve(BASE_FOLDER_PATH, '../config.json');
	const loadedConfig = loadJson(configFilePath);

	if (!loadedConfig) {
		// No config file found, use baseConfig with app metadata
		return { ...baseConfig, ...appMetadata };
	}

	// Merge loadedConfig with baseConfig
	const mergedConfig = deepMerge({ ...baseConfig }, loadedConfig);

	// Add app metadata
	mergedConfig.appName = appMetadata.appName;
	mergedConfig.appVersion = appMetadata.appVersion;
	return mergedConfig;
})();


