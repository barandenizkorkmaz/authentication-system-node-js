export default class ResponseHandler {
	static OK(res, message = 'OK', data = null) {
		return res.status(200).json({success: true, message, data});
	}

	static CREATED(res, message = 'Created', data = null) {
		return res.status(201).json({success: true, message, data});
	}

	static NO_CONTENT(res) {
		return res.sendStatus(204);
	}

	static BAD_REQUEST(res, message = 'Bad Request', data = null) {
		return res.status(400).json({success: false, message, data});
	}

	static UNAUTHORIZED(res, message = 'Unauthorized', data = null) {
		return res.status(401).json({success: false, message, data});
	}

	static FORBIDDEN(res, message = 'Forbidden', data = null) {
		return res.status(403).json({success: false, message, data});
	}

	static NOT_FOUND(res, message = 'Not Found', data = null) {
		return res.status(404).json({success: false, message, data});
	}

	static CONFLICT(res, message = 'Conflict', data = null) {
		return res.status(409).json({success: false, message, data});
	}

	static ERROR(res, err = null, message = 'Internal Server Error') {
		if (err instanceof Error) {
			console.error(err);
			message = err.message || message;
		}

		return res.status(500).json({success: false, message, data: err});
	}

	static HANDLE_ERROR(err, req, res, next) {
		if (res.headersSent) {
			return next(err);
		}

		const status = err.status >= 400 && err.status < 600 ? err.status : 500;
		const message = err.message || 'Internal Server Error';
		return res.status(status).json({success: false, message});
	}
}
