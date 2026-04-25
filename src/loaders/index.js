import {connectToDB} from './db.js';
import {signalHandler} from './handlers.js';

export default async () => {
	await connectToDB();
	signalHandler();
};
