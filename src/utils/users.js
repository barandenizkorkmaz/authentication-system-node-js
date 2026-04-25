import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {SALT_ROUNDS} from '../constants/users.js';

export const hashPassword = async password => {
	const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

	return hashedPassword;
};

export const verifyPassword = async (password, hashedPassword) => {
	const isMatch = await bcrypt.compare(password, hashedPassword);

	return isMatch;
};

export const getAuthTokenOptions = () => ({
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'lax',
	maxAge: 60 * 60 * 1000,
});

export const createJwtToken = (payload, expiresIn = '1h') => jwt.sign(payload, process.env.JWT_SECRET, {expiresIn});
