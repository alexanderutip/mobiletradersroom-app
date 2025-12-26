import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './protected-route';

export const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <div className="p-4">Home Page</div>
            </ProtectedRoute>
        )
    },
    {
        path: '*',
        element: (
            <Navigate
                to="/"
                replace
            />
        )
    }
]);
