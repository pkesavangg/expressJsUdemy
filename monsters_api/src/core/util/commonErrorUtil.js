import { LangConfig } from "../config/lang.config.js";
import { getErrorMessages } from "../helper/errorHandler.js";

export function getErrors(errors, route = null) {
    if (Array.isArray(errors.errors) && errors.errors.length > 0) {
        const lang = LangConfig.common.badRequest;
        const errorResponse = {
            ...lang,
            errors: errors.errors.map(error => {
                const extraProperties = error.params?.missingProperty || error.params?.additionalProperty;
                let errorPath = (error.dataPath + `${extraProperties ? '.' + extraProperties : ''}`).replace('.', '');
                const errorKeyword = error.params?.missingProperty || error.params?.additionalProperty || error.dataPath.split('.').pop() || 'unknown';
                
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


