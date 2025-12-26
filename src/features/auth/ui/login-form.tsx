import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from 'shared/ui';
import { useLogin } from '../api/use-login';
import { useAuthStore } from '../model/auth-store';
import type { LoginFormData } from '../types';

const MIN_PASSWORD_LENGTH = 6;

export const LoginForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<LoginFormData>({
        username: '',
        password: ''
    });
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});

    const loginMutation = useLogin();
    const setAuth = useAuthStore((state) => state.setAuth);

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof LoginFormData, string>> = {};

        if (!formData.username.trim()) {
            newErrors.username = 'Введите имя пользователя';
        }

        if (!formData.password) {
            newErrors.password = 'Введите пароль';
        } else if (formData.password.length < MIN_PASSWORD_LENGTH) {
            newErrors.password = `Пароль должен содержать минимум ${MIN_PASSWORD_LENGTH} символов`;
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        try {
            const response = await loginMutation.mutateAsync(formData);
            setAuth(response.user, response.token);
            // Редирект на главную страницу после успешной авторизации
            navigate('/', { replace: true });
        } catch {
            // Ошибка обрабатывается через React Query
        }
    };

    const handleChange = (field: keyof LoginFormData) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        // Очистка ошибки при изменении поля
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <Input
                label="Имя пользователя"
                type="text"
                value={formData.username}
                onChange={handleChange('username')}
                error={errors.username}
                fullWidth
                autoComplete="username"
                autoCapitalize="none"
            />

            <Input
                label="Пароль"
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                error={errors.password}
                fullWidth
                autoComplete="current-password"
            />

            {loginMutation.isError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">
                        Неверное имя пользователя или пароль
                    </p>
                </div>
            )}

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loginMutation.isPending}
            >
                {loginMutation.isPending ? 'Вход...' : 'Войти'}
            </Button>
        </form>
    );
};
