const errorMessages = {
    'required': (key) => `Required property '${key}' is missing.`,
    'additionalProperties': (key) => `Unexpected property '${key}' found.`,
    'minLength': (key, { limit }) => `Property '${key}' should be at least ${limit} character(s).`,
    'minimum': (key, { limit }) => `Property '${key}' must be at least ${limit}.`,
    'maximum': (key, { limit }) => `Property '${key}' must not exceed ${limit}.`,
    'maxLength': (key, { limit }) => `Property '${key}' should be at most ${limit} character(s).`,
    'minItems': (key, { limit }) => `Property '${key}' must have at least ${limit} item(s).`,
    'maxItems': (key, { limit }) => `Property '${key}' must not contain more than ${limit} items.`,
    'enum': (key, { allowedValues }) => `Invalid value for '${key}'. Allowed values are: ${allowedValues.join(', ')}.`,
    'type': (key, { type }) => `Invalid type for '${key}'. It should be ${type}.`,
    'oneOf': (key) => `Invalid type for '${key}'.`,
    'nullable': (key) => `Property '${key}' cannot be null.`,
    'format': (key, params) => {
        if (params && params.format === 'uri') {
            return `Invalid URI format for '${key}'. It should be a valid URI.`;
        }
        return `Invalid format for '${key}'.`;
    },
    'pattern': (key, params) => {
        return `Invalid format for '${key}'. It should match the pattern: ${params.pattern}.`;
    },
    'x-personality': (key) => `Invalid value for '${key}'. Allowed values are: introvert, extrovert, thinker, feeler.`
};

export function getErrorMessages(error, errorPath, errorKeyword) {
    let fieldName = errorPath;
    let errorMessage;

    if (error.keyword === 'pattern') {
        const messageGenerator = errorMessages['pattern'];
        if (messageGenerator) {
            errorMessage = messageGenerator(errorKeyword, error.params || {});
        } else {
            errorMessage = `Invalid format for '${errorKeyword}'.`;
        }
    } else if (error.keyword === 'format' && error.params && error.params.format) {
        const messageGenerator = errorMessages['format'];
        if (messageGenerator) {
            errorMessage = messageGenerator(errorKeyword, error.params);
        } else {
            errorMessage = `Invalid format for '${errorKeyword}'.`;
        }
        fieldName = error.dataPath ? error.dataPath.replace(/^\./, '') : errorPath;
    } else {
        const messageGenerator = errorMessages[error.keyword];
        if (messageGenerator) {
            errorMessage = messageGenerator(errorKeyword, error.params || {});
        } else {
            fieldName = '';
            errorMessage = `Validation error: ${error.message}`;
        }
    }

    return { fieldName, errorMessage };
}


