import {createLogger, format, transports} from 'winston';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logDir = path.resolve(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
	fs.mkdirSync(logDir);
}

const logger = createLogger({
	level: 'info',
	format: format.combine(
		format.timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
		format.errors({stack: true}),
		format.printf(({timestamp, level, message, stack, ...meta}) => {
			const base = `${timestamp} [${level.toUpperCase()}]: ${message}`;
			const rest = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
			const err = stack ? `\n${stack}` : '';
			return base + rest + err;
		}),
	),
	transports: [
		new transports.File({filename: path.join(logDir, 'route.log'), level: 'info'}),

		new transports.File({filename: path.join(logDir, 'error.log'), level: 'error'}),
	],
});

export const routeLogger = (req, res, next) => {
	const start = Date.now();
	const {method, originalUrl, headers, query, body: reqBody} = req;

	const oldSend = res.send;
	let responseBody;
	res.send = body => {
		responseBody = body;
		return oldSend.call(res, body);
	};

	res.on('finish', () => {
		logger.info('HTTP transaction', {
			method,
			url: originalUrl,
			durationMs: Date.now() - start,
			request: {headers, query, body: reqBody},
			response: {statusCode: res.statusCode, body: responseBody},
		});
	});

	next();
};

export const errorLogger = (err, req, res, next) => {
	logger.error('Unhandled exception', {
		method: req.method,
		url: req.originalUrl,
		headers: req.headers,
		query: req.query,
		body: req.body,
		message: err.message,
		stack: err.stack,
	});

	next(err);
};
