export interface ServerValidationErrors {
    [fieldName: string]: Array<string>;
}

export interface FieldNameMapping {
    [serverFieldName: string]: string;
}

export interface ServerValidationResult {
    hasFieldErrors: boolean;
    description?: string;
}
