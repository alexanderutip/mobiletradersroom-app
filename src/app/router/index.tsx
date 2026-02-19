import { createBrowserRouter, Navigate } from 'react-router-dom';

import { AccountDetailsPage } from 'pages/account-details';
import { AccountsPage } from 'pages/accounts';
import { CreateAccountPage } from 'pages/create-account';
import { EmailVerificationPage } from 'pages/email-verification';
import { HomePage } from 'pages/home';
import { LoginPage } from 'pages/login';
import { PasswordRecoveryPage } from 'pages/password-recovery';
import { PaymentsPage } from 'pages/payments';
import {
    ProfilePage,
    ProfilePersonalDataPage,
    ProfileChangePasswordPage
} from 'pages/profile';
import { RecoveryCodePage } from 'pages/recovery-code';
import { RegistrationPage } from 'pages/registration';
import { TradingPage } from 'pages/trading';

import { AuthRoute } from './auth-route';
import { ProtectedRoute } from './protected-route';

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
        path: '/profile',
        element: (
            <ProtectedRoute>
                <ProfilePage />
            </ProtectedRoute>
        )
    },
    {
        path: '/profile/personal-data',
        element: (
            <ProtectedRoute>
                <ProfilePersonalDataPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/profile/change-password',
        element: (
            <ProtectedRoute>
                <ProfileChangePasswordPage />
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
        path: '/accounts',
        element: (
            <ProtectedRoute>
                <AccountsPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/accounts/create',
        element: (
            <ProtectedRoute>
                <CreateAccountPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/accounts/:accountId',
        element: (
            <ProtectedRoute>
                <AccountDetailsPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/accounts/create',
        element: (
            <ProtectedRoute>
                <CreateAccountPage />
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
