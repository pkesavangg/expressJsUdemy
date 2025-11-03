import bodyParser from 'body-parser';
import cors from 'cors';

export default (server) => {
	server.use(bodyParser.urlencoded({ extended: true }));
	server.use(bodyParser.json({ limit: '30mb' }));

	server.set('etag', false);

	server.use(cors());
};


