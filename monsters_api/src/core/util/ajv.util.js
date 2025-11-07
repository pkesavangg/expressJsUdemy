import Ajv from 'ajv';

export const ajv = new Ajv({ allErrors: true });

export const getApiError = (errors) => {
	// Required field check
	const requiredErrorList = errors.filter((error) => {
		return error.keyword === 'required';
	});
	if (requiredErrorList.length > 0) {
		const key = requiredErrorList[0].params.missingProperty;
		return `Missing required value "${key}"`;
	}

	// Type && Pattern Check
	const typeErrorList = errors.filter((error) => {
		return error.keyword === 'type' || error.keyword === 'pattern';
	});
	if (typeErrorList.length > 0) {
		return `${typeErrorList[0].instancePath} ${typeErrorList[0].message}`;
	}

	// Length Check
	const lengthErrorList = errors.filter((error) => {
		return error.keyword === 'minLength' || error.keyword === 'maxLength';
	});
	if (lengthErrorList.length > 0) {
		return `${lengthErrorList[0].instancePath} ${lengthErrorList[0].message}`;
	}

	// Enum Check
	const enumErrorList = errors.filter((error) => {
		return error.keyword === 'enum';
	});
	if (enumErrorList.length > 0) {
		return `${enumErrorList[0].instancePath} ${enumErrorList[0].message} ${enumErrorList[0].params.allowedValues.toString()}`;
	}

	// Additional properties
	const additionalPropertiesErrorList = errors.filter((error) => {
		return error.keyword === 'additionalProperties';
	});
	if (additionalPropertiesErrorList.length > 0) {
		return `${additionalPropertiesErrorList[0].instancePath} ${additionalPropertiesErrorList[0].message} ${additionalPropertiesErrorList[0].params.additionalProperty}`;
	}
	return 'Unknown error';
};



