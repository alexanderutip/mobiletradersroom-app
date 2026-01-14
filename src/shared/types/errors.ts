export interface ApiError {
    message?: string;
    code?: string;
    status?: number;
    errors?: Record<string, Array<string>>;
    result?: string;
    error_number?: number;
    description?: string;
}

export interface ValidationError extends ApiError {
    errors: Record<string, Array<string>>;
}

export class AppError extends Error {
    constructor(
        message: string,
        public code?: string,
        public status?: number
    ) {
        super(message);
        this.name = 'AppError';
    }
}
