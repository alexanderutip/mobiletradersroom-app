# API Документация

Документация по API для интеграции с WebOffice.

## Содержание

- [WebOffice API](./weboffice-api.md) - Базовый API клиент и конфигурация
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

const response = await webofficeClient.get('/api/endpoint');
```

## Структура API

- **WebOffice Client** (`shared/api/weboffice-client.ts`) - Базовый HTTP клиент
- **Entities API** - API для работы с сущностями (страны, документы)

