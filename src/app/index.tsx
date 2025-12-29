import { RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/query-provider';
import { AuthProvider } from './providers/auth-provider';
import { ErrorBoundary } from './error-boundary';
import { router } from './router';

export const App = () => (
    <ErrorBoundary>
        <QueryProvider>
            <AuthProvider>
                <RouterProvider router={router} />
            </AuthProvider>
        </QueryProvider>
    </ErrorBoundary>
);
