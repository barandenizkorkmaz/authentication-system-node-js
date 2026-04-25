import ResponseHandler from '../utils/response-handler.js';

export const validate = schema => (req, res, next) => {
	const {error, value} = schema.validate(req.body, {abortEarly: false});

	if (error) {
		return ResponseHandler.BAD_REQUEST(res, error.details.map(d => d.message).join(', '));
	}

	req.validatedBody = value;
	next();
};
