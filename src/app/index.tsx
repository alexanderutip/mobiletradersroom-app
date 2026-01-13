import { RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/query-provider';
import { AuthProvider } from './providers/auth-provider';
import { MuiThemeProvider } from './providers/mui-theme-provider';
import { ErrorBoundary } from './error-boundary';
import { router } from './router';

export const App = () => (
    <ErrorBoundary>
        <MuiThemeProvider>
            <QueryProvider>
                <AuthProvider>
                    <RouterProvider router={router} />
                </AuthProvider>
            </QueryProvider>
        </MuiThemeProvider>
    </ErrorBoundary>
);
