import { LangConfig } from "../config/lang.config.js";
import { RESPONSE_CODES } from "../enum/common.enum.js";

/** APIError
 * an error that would typically return a 400 to the user
 */
export class APIError extends Error {
    constructor(message = 'An error occurred') {
        super(message);
        this.name = 'APIError';
    }
}

export class APIErrorResponse extends APIError {
    constructor(title = 'Error', message = 'An error occurred', statusCode = RESPONSE_CODES.INTERNAL_SERVER_ERROR) {
        super(message);
        this.title = title;
        this.statusCode = statusCode;
    }
}

export class APIErrorObjectResponse extends APIErrorResponse {
    constructor(error = { title: 'Error', message: 'An error occurred' }, statusCode = RESPONSE_CODES.INTERNAL_SERVER_ERROR) {
        super(error.title, error.message, statusCode);
    }
}

/** NotFoundError
 * an error that would typically return a 404 to the user
 */
export class APINotFoundError extends APIErrorObjectResponse {
    constructor(error = LangConfig.common.notFound) {
        super(error, RESPONSE_CODES.NOT_FOUND);
        this.name = 'NotFoundError';
    }
}

/** BadRequestError
 * an error that would typically return a 400 to the user
 */
export class APIBadRequestError extends APIErrorObjectResponse {
    constructor(error = LangConfig.common.badRequest) {
        super(error, RESPONSE_CODES.BAD_REQUEST);
        this.name = 'BadRequestError';
    }
}

/** InternalServerError
 * an error that would typically return a 500 to the user
 */
export class APIInternalServerError extends APIErrorObjectResponse {
    constructor(error = LangConfig.common.internalServerError) {
        super(error, RESPONSE_CODES.INTERNAL_SERVER_ERROR);
        this.name = 'InternalServerError';
    }
}


