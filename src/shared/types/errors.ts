export interface ApiError {
    result: string;
    description?: string;
    error_number?: number;
    errors?: Record<string, Array<string>>;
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
