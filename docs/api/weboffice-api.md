# WebOffice API

Документация по базовому API клиенту для работы с WebOffice.

## Конфигурация

API клиент использует настройки из `config.js`:

- `webofficeDomain` - базовый URL WebOffice сервера
- `apiKey` - API ключ для аутентификации

## Использование

```typescript
import { webofficeClient } from 'shared/api/weboffice-client';

// Прямое использование клиента
const response = await webofficeClient.get('/api/endpoint');
```

## Заголовки

Все запросы автоматически включают:
- `Content-Type: application/json`
- `X-API-Key: {apiKey}` (из config.js)

## Обработка ошибок

Ошибки обрабатываются через `handleApiError` из `shared/lib/error-handler/api-error-handler.ts`.

