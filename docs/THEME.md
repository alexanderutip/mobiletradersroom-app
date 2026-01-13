# Документация по системе тем

## Обзор

Система тем в `mobiletradersroom-app` реализована аналогично `crm-react-app` - с синхронной загрузкой на этапе сборки через прямой импорт файлов.

## Архитектура

### Основной файл: `src/shared/lib/theme/theme.ts`

Этот файл:
- Загружает файлы темы синхронно на этапе сборки через прямой импорт (аналогично `crm-react-app`, где импортируется `palette.scss`)
- Создает MUI тему с кастомными данными (меню, виджеты, переводы, логотип)
- Экспортирует готовую тему для использования в приложении

### Провайдер: `src/app/providers/mui-theme-provider.tsx`

Использует тему из `theme.ts` и предоставляет её через `ThemeProvider` из MUI.

## Структура файлов темы

```
src/settings/
└── theme_example/          # Дефолтная тема
    ├── colors.json
    ├── menu.json
    ├── widgets.json
    ├── images/
    │   └── logo.svg
    └── i18n/
        ├── ru/
        │   ├── menu.json
        │   └── widgets.json
        ├── en/
        │   ├── menu.json
        │   └── widgets.json
        └── pt/
            ├── menu.json
            └── widgets.json
```

## Формат файлов

### colors.json
```json
{
  "primary": {
    "600": "#2563eb",
    "800": "#1e40af"
  },
  "secondary": { ... },
  "error": { ... },
  ...
}
```

### menu.json
```json
[
  {
    "key": "payments",
    "order": 3,
    "enable": true
  },
  ...
]
```

### widgets.json
```json
[
  {
    "key": "profile",
    "order": 1,
    "enable": true,
    "version": "default"
  },
  ...
]
```

### i18n/{lang}/menu.json
```json
{
  "payments": "Платежи",
  "support": "Поддержка",
  ...
}
```

## Преимущества реализации

1. **Синхронная загрузка** - тема загружается на этапе сборки, нет задержек в runtime
2. **Простота** - один файл `theme.ts`, аналогично `crm-react-app`
3. **Типобезопасность** - все типы определены в `types.ts`
4. **Надежность** - прямой импорт файлов гарантирует их наличие на этапе сборки

## Отличия от старой реализации

### Старая реализация (theme-config.ts + theme-service.ts)
- ❌ Два способа загрузки (eager и async)
- ❌ Конфликт между build-time и runtime загрузкой
- ❌ Сложная структура с несколькими файлами
- ❌ theme-service не использовался
- ❌ import.meta.glob с wildcard паттернами не работал

### Новая реализация (theme.ts)
- ✅ Один способ загрузки (синхронный на этапе сборки)
- ✅ Простая структура, аналогично crm-react-app
- ✅ Прямой импорт файлов (как в crm-react-app импортируется SCSS)
- ✅ Все файлы загружаются напрямую через `import`

## Использование

Тема загружается автоматически при импорте `theme.ts`. Для изменения темы:

1. Отредактируйте файлы в `src/settings/theme_example/`
2. Пересоберите приложение: `npm run build`

## Примеры

### Разработка
```bash
npm run dev
```

### Сборка для production
```bash
npm run build
```
