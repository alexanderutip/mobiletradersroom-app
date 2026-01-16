export const getErrorMessage = (
    isError: boolean,
    error: unknown
): string | null => {
    if (!isError) {
        return null;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return 'Failed to load account types';
};
