import mongoose from 'mongoose';

const {connection} = mongoose;

connection.once('open', () => console.info('Connected to DB successfully.'));
connection.on('error', error => console.error(`Connection Error: ${error}`));
connection.on('disconnected', () => console.info('Disconnected from DB successfully.'));

export const connectToDB = async () => {
	const connectionURI = process.env.MONGO_CONNECTION_STRING;
	const options = {};
	await mongoose.connect(connectionURI, options);
};

export const disconnectFromDB = async () => {
	try {
		await mongoose.connection.close();
		process.exit(0);
	} catch (error) {
		console.error(`Disconnection Error: ${error}`);
		process.exit(1);
	}
};
