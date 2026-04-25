import {NotFoundError, InternalServerError, ConflictError, UnauthorizedError, ValidationError} from '../errors/index.js';
import UserModel from '../models/user.js';
import {hashPassword, createJwtToken, verifyPassword} from '../utils/users.js';

export const create = async (userData = {}) => {
	const {
		username,
		password,
	} = userData;

	if (await UserModel.exists({username})) {
		throw new ConflictError(`Username ${username} already in use!`);
	}

	const hashedPassword = await hashPassword(password);

	const newUser = await UserModel.create({
		username,
		password: hashedPassword,
	});

	if (!newUser) {
		throw new InternalServerError();
	}

	const {password: _, ...userWithoutPassword} = newUser.toObject();

	return {
		user: userWithoutPassword,
	};
};

export const get = async _id => {
	const user = await UserModel.findOne({
		filter: {_id},
		lean: true
	});

	if (!user) {
		throw new NotFoundError();
	}

	const {password: _, ...userWithoutPassword} = user.toObject();

	return userWithoutPassword;
};

export const update = async (
	_id,
	userData,
) => {
	if(!_id) throw new ValidationError('Missing fields!');

	if (userData.password) {
		userData.password = await hashPassword(userData.password);
	}

	const user = await UserModel.findOne({
		filter: {
			_id
		}
	});

	if(!user) throw new NotFoundError("User not found!");

	const updatedUser = await UserModel.updateOne({
		filter: {
			_id
		},
		update: userData
	});

	const {password: _, ...userWithoutPassword} = updatedUser.toObject();

	return userWithoutPassword;
}


export const signIn = async (
	username,
	password,
) => {
	const user = await UserModel.findOne({
		filter: {
			username,
		},
	});

	if (!user) {
		throw new UnauthorizedError('Username or password is wrong');
	}

	const isMatched = await verifyPassword(password, user?.password);

	if (!isMatched) {
		throw new UnauthorizedError('Username or password is wrong');
	}

	const jwtPayload = {_id: user._id};

	const token = createJwtToken(jwtPayload);

	const {password: _, ...userWithoutPassword} = user.toObject();

	return {
		user: userWithoutPassword,
		token,
	};
};
