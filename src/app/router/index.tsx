import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './protected-route';
import { AuthRoute } from './auth-route';
import { LoginPage } from 'pages/login';
import { RegistrationPage } from 'pages/registration';
import { EmailVerificationPage } from 'pages/email-verification';
import { PasswordRecoveryPage } from 'pages/password-recovery';
import { RecoveryCodePage } from 'pages/recovery-code';
import { HomePage } from 'pages/home';
import { PaymentsPage } from 'pages/payments';
import { SupportPage } from 'pages/support';
import { ProfilePage } from 'pages/profile';
import { TradingPage } from 'pages/trading';

export const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <HomePage />
            </ProtectedRoute>
        )
    },
    {
        path: '/payments',
        element: (
            <ProtectedRoute>
                <PaymentsPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/support',
        element: (
            <ProtectedRoute>
                <SupportPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/profile',
        element: (
            <ProtectedRoute>
                <ProfilePage />
            </ProtectedRoute>
        )
    },
    {
        path: '/trading',
        element: (
            <ProtectedRoute>
                <TradingPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/login',
        element: (
            <AuthRoute>
                <LoginPage />
            </AuthRoute>
        )
    },
    {
        path: '/registration',
        element: (
            <AuthRoute>
                <RegistrationPage />
            </AuthRoute>
        )
    },
    {
        path: '/email-verification',
        element: (
            <AuthRoute>
                <EmailVerificationPage />
            </AuthRoute>
        )
    },
    {
        path: '/password-recovery',
        element: (
            <AuthRoute>
                <PasswordRecoveryPage />
            </AuthRoute>
        )
    },
    {
        path: '/recovery-code',
        element: (
            <AuthRoute>
                <RecoveryCodePage />
            </AuthRoute>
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
