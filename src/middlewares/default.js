import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

/**
 *
 * @param {NodeJS.SignalsListener} app: The Express App
 */
export const useDefaultMiddlewares = app => {
	const corsOptions = {
		origin(origin, callback) {
			if (!origin) {
				return callback(null, true);
			}

			const whitelist = ['origin1', 'origin2']; // * This will be our origins
			if (whitelist.includes(origin)) {
				callback(null, true);
			} else {
				callback(new Error('Not allowed by CORS'));
			}
		},
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
		maxAge: 600,
		exposedHeaders: ['X-RateLimit-Remaining'], // * Will be useful when limiting the Requests.
	};
	app.use(cors(corsOptions));
	app.use(express.json({limit: '1mb'}));
	app.use(express.urlencoded({extended: true}));
	app.use(helmet()); // * Customizable, look into it later.
	app.use(cookieParser()); // * Helpful.
};
