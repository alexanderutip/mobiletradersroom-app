import { Navigate } from 'react-router-dom';
import { useAuthStore } from 'features/auth';

interface AuthRouteProps {
    children: React.ReactNode;
}

export const AuthRoute = ({ children }: AuthRouteProps) => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    // Если уже авторизован, редирект на главную
    if (isAuthenticated) {
        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    return <>{children}</>;
};
