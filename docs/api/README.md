# API Документация

Документация по API для интеграции с WebOffice и системой ACS (Account Control System).

## Содержание

- [WebOffice API](./weboffice-api.md) - Базовый API клиент и конфигурация
- [ACS API](./acs-api.md) - API для аутентификации и регистрации через ACS
- [Endpoints](./endpoints.md) - Полный список всех endpoints

## Быстрый старт

### Конфигурация

Перед использованием API необходимо настроить `config.js`:

```javascript
window.config = {
    webofficeDomain: "http://weboffice.apf/",
    apiKey: "your-api-key",
    // ...
};
```

### Базовое использование

```typescript
import { webofficeClient } from 'shared/api/weboffice-client';
import { useACSLogin } from 'features/auth/api/use-acs-login';

// Авторизация через ACS
const loginMutation = useACSLogin();
await loginMutation.mutateAsync({ email, password });
```

## Структура API

- **WebOffice Client** (`shared/api/weboffice-client.ts`) - Базовый HTTP клиент
- **ACS API** (`features/auth/api/acs-api.ts`) - Функции для работы с ACS
- **Entities API** - API для работы с сущностями (страны, документы)

