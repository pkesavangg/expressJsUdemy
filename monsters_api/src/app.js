import express from 'express';
import Routes from './api/index.js';
import { AppConfig } from './core/config/configLoader.js';
import Middleware from './core/middleware/index.js';
import { errorResponseMiddleware } from './core/middleware/error-handler.middleware.js';

export default class App {
    constructor() {
        this.server = express();
    }

    async init() {
        this.initConfig();
        this.initMiddlewares();
        await this.initRoutes();
        this.initErrorHandler();
    }

    listen(port = null) {
        this.port = port || AppConfig.port;
        console.log('\nSwagger Documentation is available at');
        console.log(`\x1b[33mhttp://localhost:${this.port}/api-docs`);
        console.log(`\nListening over HTTP port ${this.port} in ${AppConfig.env} environment\x1b[0m`);
        this.server.listen(this.port);
    }

    initConfig() {
        console.log(`\n\x1b[35mUsing environment: ${AppConfig.env}\x1b[0m`);
    }

    initMiddlewares() {
        Middleware(this.server);
    }

    initErrorHandler() {
        this.server.use(errorResponseMiddleware)
    }

    async initRoutes() {
        await Routes(this.server, AppConfig.env !== 'production');
    }
}


