import jwt from 'jsonwebtoken';
import {UnauthorizedError} from '../errors/index.js';

export const requireAuthentication = (req, res, next) => {
	const authHeader = req.get("Authorization") || "";
	const parts = authHeader.split(" ");

	if(parts.length !== 2 || parts[0] !== "Bearer") {
		return next(new UnauthorizedError());
	}

	const token = parts[1];

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.user = decoded;
		next();
	} catch {
		next(new UnauthorizedError('Invalid or expired token!'));
	}
};
