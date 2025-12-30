import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/query-provider';
import { AuthProvider } from './providers/auth-provider';
import { ErrorBoundary } from './error-boundary';
import { router } from './router';
import { themeService } from 'shared/lib/theme';

export const App = () => {
    useEffect(() => {
        themeService.loadTheme().catch((error) => {
            console.warn('Theme loading failed, using defaults:', error);
        });
    }, []);

    return (
        <ErrorBoundary>
            <QueryProvider>
                <AuthProvider>
                    <RouterProvider router={router} />
                </AuthProvider>
            </QueryProvider>
        </ErrorBoundary>
    );
};
