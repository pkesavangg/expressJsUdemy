import path from 'path';
import recursive from 'recursive-readdir';
import swaggerUi from 'swagger-ui-express';
import { pathToFileURL } from 'url';
import { BASE_FOLDER_PATH } from '../core/config/app.config.js';
import { loadJson } from '../core/util/common.util.js';

const __dirname = BASE_FOLDER_PATH;

const swaggerDocWrapper = loadJson(new URL('./swagger.json', import.meta.url));
const options = {
	explorer: true,
	swaggerOptions: {
		urls: []
	}
};

export default async (server, enableSwagger) => {
	try {
		let availableRoutes = [];
		// Retrieve all routes from the current directory recursively
		const routes = await recursive(`${__dirname}${path.sep}`).then(routes => routes);

		// Determine the relative depth of the current directory
		const relativeDepth = __dirname.split(path.sep).length;

		// sort the routes by name
		routes.sort();

		console.log('\n\x1b[33mInstalling routes:');
		// Loop through each route file
		for (const filePath of routes) {

			if (enableSwagger && /swagger\.json$/.test(filePath)) {
				// Determine route path for swagger files
				const splitPath = filePath.split(path.sep).slice(relativeDepth, -1);
				const swaggerRoutePath = splitPath.length ? `/${splitPath.join('/')}/` : '';
				
				// Import the current Swagger documentation
				console.log(`\t\x1b[32m${filePath.split('/').slice(relativeDepth).join('/')}\x1b[0m`);
				// Define the path to the Swagger JSON endpoint
				const swaggerJsonPath = `${swaggerRoutePath}path/swagger.json`;
				const currentSwaggerDoc = loadJson(filePath);

				if (swaggerRoutePath !== '') {
					// Configure the Swagger JSON endpoint
					server.get(swaggerJsonPath, (req, res) => {
						// Send the current Swagger documentation as a response
						res.json(currentSwaggerDoc)
					});

					options.swaggerOptions.urls.push({
						url: swaggerJsonPath,
						name: currentSwaggerDoc.info.title
					});
				}
				// Update the main Swagger documentation with paths, definitions, and tags
				// Iterate through each API path defined in the current Swagger documentation
				if (currentSwaggerDoc.paths) {
					Object.keys(currentSwaggerDoc.paths).forEach((apiPath) => {
						// Construct the complete API path by appending the base path to each individual path
						// and store it in the Swagger document wrapper's paths object
						swaggerDocWrapper.paths[`${currentSwaggerDoc.servers[0].url}${apiPath}`] =
							currentSwaggerDoc.paths[apiPath];
					});
				}
				// Iterate through each definition (model) defined in the current Swagger documentation
				if (currentSwaggerDoc.components?.schemas) {
					Object.keys(currentSwaggerDoc.components?.schemas).forEach((definition) => {
						// Copy each definition to the Swagger document wrapper's definitions object
						swaggerDocWrapper.components.schemas[definition] = currentSwaggerDoc.components?.schemas[definition];
					});
				}
				// Check if tags are defined in the current Swagger documentation and if they contain any elements
				if (currentSwaggerDoc.tags && currentSwaggerDoc.tags.length) {
					// Push the tags array (possibly containing multiple tags) into the Swagger document wrapper's tags array
					swaggerDocWrapper.tags.push([...currentSwaggerDoc.tags]);
				}
			}

			// Check if the file is a route.js file
			if (/route\.js$/.test(filePath)) {
				// Determine route path for route files
				const splitPath = filePath.split(path.sep).slice(relativeDepth, -1);
				const routePath = splitPath.length ? `/${splitPath.join('/')}/` : '';
				
				console.log(`\t\x1b[32m${filePath.split(path.sep).slice(relativeDepth).join('/')}\x1b[0m`);
				const { default: apiRoutes } = await import(pathToFileURL(filePath));
				apiRoutes.stack.forEach(o => {
					o.route.stack && o.route.stack && o.route.stack.forEach(layer => {
						// removing / ends with path variable
						if (!layer.method) return;
						const combinedPath = layer.method.toLowerCase() + '##' + routePath.slice(0, routePath.length - 1).toLowerCase() + o.route.path.toLowerCase();
						if (!availableRoutes.includes(combinedPath)) {
							availableRoutes.push(combinedPath);
						}
					})
				})
				server.use(routePath, apiRoutes);
			}

		}
		console.log('\n\x1b[35mAll routes have been set up\n');
		if (enableSwagger) {
			// Configure the main Swagger JSON endpoint
			server.get('/swagger.json', (req, res) => res.json(swaggerDocWrapper));
			options.swaggerOptions.urls = [{
				url: '/swagger.json',
				name: 'All'
			}, ...options.swaggerOptions.urls];
			// Set up Swagger UI middleware
			server.use('/api-docs', swaggerUi.serve, swaggerUi.setup(null, options));
		}
	} catch (err) {
		console.error('Route setup error', err);
	}
};

