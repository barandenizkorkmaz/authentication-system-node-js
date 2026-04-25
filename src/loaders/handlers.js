import {disconnectFromDB} from './db.js';

export const signalHandler = () => {
	process.on('SIGINT', disconnectFromDB);
	process.on('SIGTERM', disconnectFromDB);
	process.on('SIGQUIT', disconnectFromDB);
};
