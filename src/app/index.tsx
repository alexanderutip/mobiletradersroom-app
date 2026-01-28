import { RouterProvider } from 'react-router-dom';

import { CountryBlockProvider } from 'features/country-block';

import { NotificationProvider } from 'shared/lib/notifications';

import { ErrorBoundary } from './error-boundary';
import { AuthProvider } from './providers/auth-provider';
import { MuiThemeProvider } from './providers/mui-theme-provider';
import { QueryProvider } from './providers/query-provider';
import { SettingsProvider } from './providers/settings-provider';
import { router } from './router';

export const App = () => (
    <ErrorBoundary>
        <MuiThemeProvider>
            <NotificationProvider>
                <QueryProvider>
                    <SettingsProvider>
                        <CountryBlockProvider>
                            <AuthProvider>
                                <RouterProvider router={router} />
                            </AuthProvider>
                        </CountryBlockProvider>
                    </SettingsProvider>
                </QueryProvider>
            </NotificationProvider>
        </MuiThemeProvider>
    </ErrorBoundary>
);
