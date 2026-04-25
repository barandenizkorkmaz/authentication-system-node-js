import * as UserService from '../services/user.js';
import ResponseHandler from '../utils/response-handler.js';

export const create = async (req, res, next) => {
	try {
		const userData = req.body;
		const newUser = await UserService.create(userData);

		return ResponseHandler.CREATED(res, 'User created', newUser);
	} catch (error) {
		next(error);
	}
};

export const get = async (req, res, next) => {
	try {
		const _id = req.user?._id
		const user = await UserService.get(_id);

		return ResponseHandler.OK(res, 'OK', user);
	} catch (error) {
		next(error);
	}
};

export const update = async (req, res, next) => {
	try {
		const _id = req.user?._id;
		const userData = req.body;
		const user = await UserService.update(_id, userData);

		return ResponseHandler.OK(res, 'OK', user);
	} catch (error) {
		next(error);
	}
};

export const signIn = async (req, res, next) => {
	try {
		const {
			username,
			password,
		} = req.body;

		const user = await UserService.signIn(username, password);

		return ResponseHandler.OK(res, 'OK', user);
	} catch (error) {
		next(error);
	}
};
