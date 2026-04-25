export class AppError extends Error {
	constructor(message, statusCode) {
		super(message);
		this.status = statusCode;

		Error.captureStackTrace(this, this.constructor);
	}
}

export class ValidationError extends AppError {
	constructor(message = 'Validation failed') {
		super(message, 403);
	}
}

export class ConflictError extends AppError {
	constructor(message = 'Conflict') {
		super(message, 409);
	}
}

export class NotFoundError extends AppError {
	constructor(message = 'Not found') {
		super(message, 404);
	}
}

export class InternalServerError extends AppError {
	constructor(message = 'Internal Server Error') {
		super(message, 500);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = 'Unauthorized') {
		super(message, 401);
	}
}
