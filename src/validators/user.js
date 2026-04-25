import Joi from 'joi';

export const createUserSchema = Joi.object({
	username: Joi.string().required(),
	password: Joi.string().min(6).max(30).required(), // * Max might change *//
});

export const updateUserSchema = Joi.object({
	username: Joi.string().optional(),
	password: Joi.string().min(6).max(30).optional(), // * Max might change *//
});