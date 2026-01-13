export type ValidationErrorKey =
    | 'auth.emailMustContainAt'
    | 'auth.invalidEmail'
    | 'auth.passwordMinLength'
    | 'auth.passwordMaxLength'
    | 'auth.passwordRequirements';

export interface ValidationError {
    key: ValidationErrorKey;
    params?: Record<string, string | number>;
}
