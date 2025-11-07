import inputValidation from 'openapi-validator-middleware';

/**
 * AJV keyword to validate personality enum values
 * usage: 
 * "x-personality": true 
 * in schema
 */
const addPersonalityKeyword = (ajv) => {
    ajv.addKeyword('x-personality', {
        modifying: false,
        validate(schema, data) {
            console.log(data,'data');
            if (typeof data === 'string') {
                console.log(data,'data');
                const allowedPersonalities = ['introvert', 'extrovert', 'thinker', 'feeler'];
                return allowedPersonalities.includes(data.toLowerCase());
            }
            return true;
        },
        errors: true
    });
};

export function validatorMiddleware(swagger) {
    // Initialize the validator with the swagger schema
    // Note: getNewMiddleware should handle initialization, but we ensure it's set up correctly
    const middleware = inputValidation.getNewMiddleware(swagger, {
        firstError: false, // Return all errors, not just the first one
        beautifyErrors: true, // Make error messages more readable
        keywords: [addPersonalityKeyword] // Add custom keywords
    });
    return middleware;
}

/**
 * Validates request body for null values and empty strings
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
export function nullAndEmptyStringValidator(req, res, next) {
    if (!req.body || typeof req.body !== 'object') {
        return next();
    }

    const errors = [];
    
    // Recursively check for null and empty strings
    const validateObject = (obj, path = '') => {
        for (const [key, value] of Object.entries(obj)) {
            const currentPath = path ? `${path}.${key}` : key;
            
            if (value === null) {
                errors.push({
                    field: currentPath,
                    message: `${currentPath} cannot be null`,
                    value: null
                });
            } else if (typeof value === 'string' && value.trim() === '') {
                errors.push({
                    field: currentPath,
                    message: `${currentPath} cannot be empty`,
                    value: ''
                });
            } else if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
                // Recursively validate nested objects
                validateObject(value, currentPath);
            }
        }
    };

    validateObject(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            title: 'Invalid Input',
            message: 'Invalid input. Please check the required format and try again.',
            errors: errors.map(err => ({
                fieldName: err.field,
                errorMessage: err.message
            }))
        });
    }

    next();
}

/**
 * Creates a validator middleware that checks for missing required fields
 * @param {string[]} requiredFields - Array of required field names
 * @returns {Function} Express middleware function
 */
export function requiredFieldsValidator(requiredFields) {
    return (req, res, next) => {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({
                title: 'Invalid Input',
                message: 'Invalid input. Please check the required format and try again.',
                errors: [{
                    fieldName: 'body',
                    errorMessage: 'Request body is required'
                }]
            });
        }

        const errors = [];
        
        // Check for missing required fields
        for (const field of requiredFields) {
            if (!(field in req.body)) {
                errors.push({
                    field: field,
                    message: `${field} is required`,
                    value: undefined
                });
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({
                title: 'Invalid Input',
                message: 'Invalid input. Please check the required format and try again.',
                errors: errors.map(err => ({
                    fieldName: err.field,
                    errorMessage: err.message
                }))
            });
        }

        next();
    };
}

/**
 * Combined validator for POST requests: checks required fields, null values, and empty strings
 * @param {string[]} requiredFields - Array of required field names
 * @returns {Function[]} Array of Express middleware functions
 */
export function postRequestValidator(requiredFields) {
    return [
        requiredFieldsValidator(requiredFields),
        nullAndEmptyStringValidator
    ];
}

