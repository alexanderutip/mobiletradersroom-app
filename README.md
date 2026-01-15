# MobileTradersRoom - App

Мобильное приложение для торговой комнаты.

## Технологический стек

- **React** + **TypeScript** - UI библиотека с типизацией
- **Vite** - Сборщик и dev-сервер
- **Material-UI (MUI)** - UI библиотека с CSS-in-JS стилизацией
- **Headless UI** - Нестилизованные компоненты UI
- **React Query** (@tanstack/react-query) - Управление серверным состоянием
- **Zustand** - Управление клиентским состоянием
- **React Router** - Роутинг
- **Axios** - HTTP клиент
- **Socket.io** - WebSocket коммуникация

## Установка

```bash
npm install
```

## Запуск

```bash
npm run dev
```

## Сборка

```bash
npm run build
```

## Архитектура проекта

Проект использует архитектуру **Feature-Sliced Design (FSD)** для организации кода.

### Структура директорий

```
src/
├── app/          # Инициализация приложения, провайдеры, роутинг
├── pages/        # Страницы приложения (композиция виджетов)
├── widgets/      # Крупные самостоятельные блоки интерфейса
├── features/     # Бизнес-логика и функциональность
├── entities/     # Бизнес-сущности (модели данных)
├── shared/       # Переиспользуемые компоненты, утилиты, константы
└── assets/       # Статические ресурсы (изображения, шрифты и т.д.)

main.tsx          # Точка входа в приложение
```

### Описание слоёв FSD

- **app/** - Конфигурация приложения, глобальные провайдеры, роутинг
- **pages/** - Композиция виджетов для формирования страниц
- **widgets/** - Крупные составные блоки UI (например, хедер, сайдбар, дашборд)
- **features/** - Бизнес-функции (например, авторизация, создание заказа)
- **entities/** - Бизнес-сущности (User, Order, Product и т.д.)
- **shared/** - Общие компоненты, утилиты, типы, константы
- **assets/** - Статические файлы

### Правила импорта

- Слои могут импортировать только из нижележащих слоёв
- Запрещены циклические зависимости
- Слои: `app` → `pages` → `widgets` → `features` → `entities` → `shared`
- Внутри одного слоя слайсы могут импортировать друг друга только через Public API (index.ts)

### Структура слайсов

Каждый слайс (feature, entity, widget) может содержать следующие сегменты:

```
feature-name/
├── ui/              # UI компоненты
├── model/           # Бизнес-логика, сторы (Zustand)
├── api/             # API запросы, React Query хуки
├── lib/             # Утилиты, хелперы
├── types/           # TypeScript типы
└── index.ts         # Public API (экспорт наружу)
```

**Сегменты:**
- `ui/` - React компоненты, визуальная часть
- `model/` - Бизнес-логика, Zustand сторы, обработчики событий
- `api/` - React Query хуки, функции для работы с API
- `lib/` - Вспомогательные функции, утилиты
- `types/` - TypeScript типы и интерфейсы
- `index.ts` - Public API слайса, экспортирует только то, что нужно другим слоям

### Public API

Каждый слайс должен иметь `index.ts`, который экспортирует только необходимый функционал для использования в других слоях.

**Примеры Public API:**

```typescript
// features/auth/index.ts
export { LoginForm } from './ui/login-form';
export { useAuth } from './model/use-auth';
export type { User } from './types';

// entities/user/index.ts
export { UserCard } from './ui/user-card';
export { useUserQuery } from './api/use-user-query';
export type { User } from './types';
```

**Запрещено:**
- Импортировать внутренние файлы слайса напрямую (например, `features/auth/model/store`)
- Экспортировать всё подряд из слайса

**Разрешено:**
- Импортировать только через Public API: `features/auth`, `entities/user`

### Алиасы для импортов

Все алиасы настроены в `vite.config.ts` и `tsconfig.app.json`:

- `app/*` → `src/app/*`
- `pages/*` → `src/pages/*`
- `widgets/*` → `src/widgets/*`
- `features/*` → `src/features/*`
- `entities/*` → `src/entities/*`
- `shared/*` → `src/shared/*`
- `assets/*` → `src/assets/*`

**Правила использования:**
1. Всегда используйте алиасы для импортов между слоями
2. Для импортов внутри одного слайса можно использовать относительные пути
3. Алиасы соответствуют слоям FSD

### Принципы работы с технологиями

#### React Query

**Размещение:**
- React Query хуки размещаются в `api/` сегменте слайса
- Для entities: `entities/user/api/use-user-query.ts`
- Для features: `features/orders/api/use-orders-query.ts`

**Правила:**
- Query keys должны быть структурированными: `['user', userId]`, `['orders', filters]`
- Используйте `queryClient.invalidateQueries` для обновления данных
- Оптимистичные обновления через `onMutate` в mutations

#### Zustand

**Размещение:**
- Zustand сторы размещаются в `model/` сегменте слайса
- Для features: `features/auth/model/auth-store.ts`
- Для widgets: `widgets/header/model/header-store.ts`

**Правила:**
- Используйте для клиентского состояния (UI состояние, локальные данные)
- Не дублируйте серверное состояние (используйте React Query)
- Разделяйте сторы по доменам

#### API клиенты

**Размещение:**
- Базовый API клиент в `shared/api/client.ts`
- Специфичные API функции в `api/` сегменте слайса

### Сервисы для работы с хранилищами браузера

**Размещение:**
- Сервисы для localStorage и sessionStorage в `shared/lib/storage/`
- Типы хранилищ в `shared/lib/storage/types.ts`

**Преимущества:**
- Типобезопасность (проверка ключей и типов, автодополнение)
- Централизованная обработка ошибок
- Валидация данных
- Единый интерфейс для localStorage/sessionStorage

**Правила:**
- Всегда используйте сервисы из `shared/lib/storage`
- Не используйте `localStorage.getItem/setItem` напрямую
- Все ключи и значения должны быть типизированы

## Документация

- [API документация](./docs/api/README.md) - Документация по API WebOffice
- [Общая документация](./docs/README.md) - Общая документация проекта

## Дополнительная документация

Подробное описание архитектуры и правил работы с проектом находится в `.cursor/rules/architecture.mdc`
