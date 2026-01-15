# Список API Endpoints

Полный список всех доступных API endpoints.

## Entities

### Страны

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/countries` | Получить список всех стран |
| GET | `/api/countries/search?q={query}` | Поиск стран по запросу |

### Документы

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/v_2/page/GetSystemDocuments` | Получить список системных документов для регистрации/согласия |

**Параметры запроса:**
- `type` (string, опционально) - тип документов: `in_registration`, `in_trade_account`, `in_output`, `in_pay`, `in_footer`, `all` (по умолчанию `all`)
- `limit` (integer, по умолчанию 2) - максимальное количество записей. Для получения всех документов используйте `-1`
- `offset` (integer, по умолчанию 0) - смещение для пагинации
- `key` (string, обязательный) - ключ аутентификации
- `rand_param` (integer, обязательный) - случайный параметр для генерации ключа
- `languages` (string, опционально) - язык запроса

**Пример запроса:**
```
GET /api/v_2/page/GetSystemDocuments?type=in_registration&limit=-1&key=...&rand_param=...
```

**Формат ответа:**
```json
{
  "result": "success",
  "description": "List of system documents can successfully getting",
  "values": {
    "10": {
      "name": "Notice of risks",
      "link": "http://example.com/document.pdf",
      "in_registration": 1,
      "in_trade_account": 0,
      "size": 12345
    }
  }
}
```

## Базовый URL

Базовый URL настраивается в `config.js` через параметр `webofficeDomain`.

## Аутентификация

Все запросы требуют параметры аутентификации:
- `key` - MD5 хеш от `apiKey + rand_param`
- `rand_param` - случайное число от 1000000 до 99999999
- `languages` - код языка (ru, en, pt и т.д.)

## Формат ответов

### Успешный ответ

```json
{
    "result": "success",
    "description": "...",
    "values": { ... }
}
```

### Ошибка

```json
{
    "result": "failed",
    "description": "Описание ошибки",
    "error_number": "ERROR_CODE"
}
```

## Коды ошибок

- `INVALID_CREDENTIALS` - Неверный email или пароль
- `EMAIL_NOT_VERIFIED` - Email не подтвержден
- `EMAIL_TAKEN` - Email уже занят
- `SERVICE_UNAVAILABLE` - Сервис недоступен
- `UNKNOWN_ERROR` - Неизвестная ошибка

