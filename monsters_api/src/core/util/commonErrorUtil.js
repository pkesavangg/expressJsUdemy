import { LangConfig } from "../config/lang.config.js";
import { getErrorMessages } from "../helper/errorHandler.js";

export function getErrors(errors, route = null) {
    if (Array.isArray(errors.errors) && errors.errors.length > 0) {
        const lang = LangConfig.common.badRequest;
        const errorResponse = {
            ...lang,
            errors: errors.errors.map(error => {
                // Handle string errors (from beautifyErrors: true)
                if (typeof error === 'string') {
                    // Parse string errors like "body should have required property 'name'"
                    // or "body/personality should pass \"x-personality\" keyword validation"
                    const requiredMatch = error.match(/should have required property '(.+)'/);
                    const keywordMatch = error.match(/(.+?) should pass/);
                    
                    if (requiredMatch) {
                        const fieldName = requiredMatch[1];
                        return {
                            fieldName: fieldName,
                            errorMessage: `Required property '${fieldName}' is missing.`
                        };
                    } else if (keywordMatch) {
                        const fieldPath = keywordMatch[1];
                        const fieldName = fieldPath.split('/').pop() || fieldPath;
                        // Extract the keyword from the error message
                        const keywordMatch2 = error.match(/"(.+?)" keyword/);
                        const keyword = keywordMatch2 ? keywordMatch2[1] : 'validation';
                        
                        if (keyword === 'x-personality') {
                            return {
                                fieldName: fieldName,
                                errorMessage: `Invalid value for '${fieldName}'. Allowed values are: introvert, extrovert, thinker, feeler.`
                            };
                        }
                        return {
                            fieldName: fieldName,
                            errorMessage: `Invalid value for '${fieldName}'.`
                        };
                    } else {
                        // Generic error message
                        return {
                            fieldName: '',
                            errorMessage: error
                        };
                    }
                }
                
                // Handle structured error objects
                const extraProperties = error.params?.missingProperty || error.params?.additionalProperty;
                const dataPath = error.dataPath || '';
                let errorPath = (dataPath + `${extraProperties ? '.' + extraProperties : ''}`).replace(/^\./, '');
                const errorKeyword = error.params?.missingProperty || error.params?.additionalProperty || (dataPath ? dataPath.split('.').pop() : 'unknown') || 'unknown';
                
                // Convert errorPath having [] or empty and make the content prepend with .
                errorPath = errorPath.replaceAll('[', '.').replaceAll(']', '');
                
                return getErrorMessages(error, errorPath, errorKeyword);
            })
        };
        return errorResponse;
    }
    return {
        ...LangConfig.common.badRequest,
        errors: []
    };
}


