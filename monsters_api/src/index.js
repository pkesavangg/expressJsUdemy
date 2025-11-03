import App from './app.js';
import { AppConfig } from './core/config/configLoader.js';

const DEV_PORT = process.env.PORT || AppConfig.port;

const server = new App();
server.init().then(() => {
    server.listen(DEV_PORT);
});


