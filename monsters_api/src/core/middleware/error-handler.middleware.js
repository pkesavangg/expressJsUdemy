import swaggerValidation from 'openapi-validator-middleware';
import { APIErrorResponse, APINotFoundError } from '../model/error.model.js';
import { getErrors } from '../util/commonErrorUtil.js';
import { RESPONSE_CODES } from '../enum/common.enum.js';

export const errorResponseMiddleware = async function (err, req, res, next) {
	console.log(err,'err errorResponseMiddleware');
	if (err instanceof APIErrorResponse) {
		if (err instanceof APINotFoundError) {
			return res.status(err.statusCode).json({
				title: err.title,
				message: err.message,
				errors: []
			});
		}
		return res.status(err.statusCode).json({
			title: err.title,
			message: err.message,
			errors: []
		});
	} else if (err instanceof swaggerValidation.InputValidationError) {
		const errorResponse = getErrors(err, req.path);
		return res.status(RESPONSE_CODES.BAD_REQUEST).json(errorResponse);
	} else {
		console.error('Internal server error:', err);
		return res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
			title: 'Internal Server Error',
			message: 'An unexpected error occurred. Please try again later.',
			errors: []
		});
	}
};

