# Список API Endpoints

Полный список всех доступных API endpoints.

## ACS (Account Control System)

### Авторизация и регистрация

| Method | Endpoint | Описание |
|--------|----------|----------|
| POST | `/api/acs/login` | Авторизация пользователя |
| POST | `/api/acs/register` | Регистрация нового пользователя |
| POST | `/api/acs/verify-email` | Проверка доступности email |
| POST | `/api/acs/verify-email-code` | Подтверждение email по коду |

## Entities

### Страны

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/countries` | Получить список всех стран |
| GET | `/api/countries/search?q={query}` | Поиск стран по запросу |

### Документы

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/documents` | Получить список документов для чекбоксов |

## Базовый URL

Базовый URL настраивается в `config.js` через параметр `webofficeDomain`.

## Аутентификация

Все запросы требуют заголовок `X-API-Key` с значением из `config.js` (`apiKey`).

## Формат ответов

### Успешный ответ

```json
{
    "data": { ... }
}
```

### Ошибка

```json
{
    "message": "Описание ошибки",
    "code": "ERROR_CODE",
    "status": 400
}
```

## Коды ошибок

- `INVALID_CREDENTIALS` - Неверный email или пароль
- `EMAIL_NOT_VERIFIED` - Email не подтвержден
- `EMAIL_TAKEN` - Email уже занят
- `SERVICE_UNAVAILABLE` - Сервис недоступен
- `UNKNOWN_ERROR` - Неизвестная ошибка

