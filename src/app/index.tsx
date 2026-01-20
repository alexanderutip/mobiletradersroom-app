import { RouterProvider } from 'react-router-dom';

import { CountryBlockProvider } from 'features/country-block';

import { ErrorBoundary } from './error-boundary';
import { AuthProvider } from './providers/auth-provider';
import { MuiThemeProvider } from './providers/mui-theme-provider';
import { QueryProvider } from './providers/query-provider';
import { SettingsProvider } from './providers/settings-provider';
import { router } from './router';

export const App = () => (
    <ErrorBoundary>
        <MuiThemeProvider>
            <QueryProvider>
                <SettingsProvider>
                    <CountryBlockProvider>
                        <AuthProvider>
                            <RouterProvider router={router} />
                        </AuthProvider>
                    </CountryBlockProvider>
                </SettingsProvider>
            </QueryProvider>
        </MuiThemeProvider>
    </ErrorBoundary>
);
