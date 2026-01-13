import { RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/query-provider';
import { AuthProvider } from './providers/auth-provider';
import { MuiThemeProvider } from './providers/mui-theme-provider';
import { ErrorBoundary } from './error-boundary';
import { CountryBlockProvider } from 'features/country-block';
import { router } from './router';

export const App = () => (
    <ErrorBoundary>
        <MuiThemeProvider>
            <QueryProvider>
                <CountryBlockProvider>
                    <AuthProvider>
                        <RouterProvider router={router} />
                    </AuthProvider>
                </CountryBlockProvider>
            </QueryProvider>
        </MuiThemeProvider>
    </ErrorBoundary>
);
