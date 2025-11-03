import pgp from 'pg-promise';
import { AppConfig } from './configLoader.js';

const Database = {};
const pg = pgp({
	error(e) {
		if (AppConfig.env === 'development') {
			console.log(e.query);
			if (e.params) {
				console.log(e.params);
			}
		}
	}
});

// Postgres represents bigint as signed 64-bit values, but since javascript can
// only represent integral values with absolute precision to 2^53 - 1, so
// the library returns the value as a string to prevent data loss.
// We don't really care, though, so we can tell the library to return as a
// number here.
pg.pg.types.setTypeParser(20, parseInt);

const DBConfig = AppConfig.db;

Database.reader = pg({
	host: DBConfig.host,
	port: DBConfig.port,
	database: DBConfig.database,
	user: DBConfig.user,
	password: DBConfig.password,
});

Database.writer = Database.reader;

export default Database;


