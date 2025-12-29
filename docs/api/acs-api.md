# ACS API (Account Control System)

Документация по API для работы с системой единой авторизации ACS.

## Обзор

ACS позволяет авторизоваться один раз и получить доступ ко всем сервисам через единый токен `acsToken`.

## Endpoints

### Авторизация

**POST** `/api/acs/login`

Авторизация пользователя по email и паролю.

**Request:**
```typescript
{
    email: string;
    password: string;
}
```

**Response:**
```typescript
{
    acsToken: string;
    user: {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        isEmailVerified: boolean;
    };
}
```

**Ошибки:**
- `401` - Неверный email или пароль
- `403` - Email не подтвержден (редирект на `/email-verification`)
- `500` - Сервис недоступен

### Регистрация

**POST** `/api/acs/register`

Регистрация нового пользователя.

**Request:**
```typescript
{
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    country?: string;
    phone?: string;
}
```

**Response:**
```typescript
{
    email: string;
    message: string;
}
```

После успешной регистрации код подтверждения отправляется на email.

### Проверка доступности email

**POST** `/api/acs/verify-email`

Проверка, доступен ли email для регистрации (только подтвержденные email).

**Request:**
```typescript
{
    email: string;
}
```

**Response:**
```typescript
{
    available: boolean;
}
```

### Подтверждение email

**POST** `/api/acs/verify-email-code`

Подтверждение email по коду из письма.

**Request:**
```typescript
{
    email: string;
    code: string;
}
```

**Response:**
```typescript
{
    acsToken: string;
    user: {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        isEmailVerified: boolean;
    };
}
```

После подтверждения пользователь автоматически авторизуется.

## Использование в коде

### React Query хуки

```typescript
import { useACSLogin } from 'features/auth/api/use-acs-login';
import { useACSRegister } from 'features/auth/api/use-acs-register';
import { useVerifyEmailCode } from 'features/auth/api/use-verify-email-code';

// Авторизация
const loginMutation = useACSLogin();
await loginMutation.mutateAsync({ email, password });

// Регистрация
const registerMutation = useACSRegister();
await registerMutation.mutateAsync({ email, password, firstName, lastName });

// Подтверждение email
const verifyMutation = useVerifyEmailCode();
await verifyMutation.mutateAsync({ email, code });
```

## Хранение токена

`acsToken` автоматически сохраняется в `localStorage` при успешной авторизации через сервис `shared/lib/storage/local-storage.ts`.

## Обработка ошибок

Все ошибки обрабатываются через `handleApiError` и возвращают структурированные сообщения:

```typescript
{
    message: string;  // Пользовательское сообщение
    code?: string;    // Код ошибки
    status?: number;  // HTTP статус
}
```

