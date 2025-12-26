import { RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/query-provider';
import { AuthProvider } from './providers/auth-provider';
import { router } from './router';

export const App = () => (
    <QueryProvider>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </QueryProvider>
);
