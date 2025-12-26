import { useEffect } from 'react';
import { useAuthStore } from 'features/auth';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const setAuth = useAuthStore((state) => state.setAuth);
    const token = useAuthStore((state) => state.token);

    useEffect(() => {
    // Проверка токена при загрузке приложения
        const savedToken = localStorage.getItem('token');

        if (savedToken && !token) {
            // Если есть токен, но нет состояния авторизации
            // В реальном приложении здесь нужно проверить токен через API
            // Пока просто восстанавливаем состояние из localStorage
            // TODO: Добавить проверку токена через API

            // Временное решение: если есть токен, считаем пользователя авторизованным
            // В реальном приложении нужно получить данные пользователя через API
            const savedUser = localStorage.getItem('user');
            if (savedUser) {
                try {
                    const user = JSON.parse(savedUser);
                    setAuth(user, savedToken);
                } catch {
                    // Если не удалось распарсить, очищаем
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                }
            }
        }
    }, [setAuth, token]);

    return <>{children}</>;
};
