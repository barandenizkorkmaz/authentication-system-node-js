import 'dotenv/config';
import express from 'express';
import http from 'http';
import loaders from './loaders/index.js';
import routes from './routes/index.js';
import {useDefaultMiddlewares} from './middlewares/index.js';
import ResponseHandler from './utils/response-handler.js';
import {routeLogger, errorLogger} from './utils/logger.js';

const main = async () => {
	await loaders();

	const app = express();

	useDefaultMiddlewares(app);

	app.use(routeLogger);

	const server = http.createServer(app);

	const port = process.env.PORT || 3001;
	server.listen(port, () => {
		console.info(`Server is running on port ${port}`);
	});

	app.get('/api/v1', (req, res) => res.status(200).send('Hello From The APP!'));

	app.use('/api/v1', routes);

	app.use((req, res) => {
		ResponseHandler.NOT_FOUND(res, '404 Not Found');
	});

	app.use(errorLogger);

	app.use(ResponseHandler.HANDLE_ERROR);
};

main().catch(error => {
	console.error('An error occurred:', error);
	process.exit(1);
});
