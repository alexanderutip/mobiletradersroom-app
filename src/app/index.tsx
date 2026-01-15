import { RouterProvider } from 'react-router-dom';

import { CountryBlockProvider } from 'features/country-block';

import { ErrorBoundary } from './error-boundary';
import { AuthProvider } from './providers/auth-provider';
import { MuiThemeProvider } from './providers/mui-theme-provider';
import { QueryProvider } from './providers/query-provider';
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
