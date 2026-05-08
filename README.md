# Resonance Frontend

Клиентская часть проекта на React + Vite.

## Требования

- Node.js 18+
- npm 9+

## Быстрый старт

```bash
cd frontend
npm install
npm run dev
```

Приложение запускается на `http://localhost:5173`.

## Скрипты

- `npm run dev` — запуск в режиме разработки
- `npm run build` — production-сборка в `dist`
- `npm run preview` — локальный просмотр production-сборки

## Переменные окружения

Используется переменная:

- `VITE_API_URL` — базовый URL backend API

Если переменная не задана, используется значение по умолчанию: `/api`.

Пример для локальной разработки в файле `.env`:

```env
VITE_API_URL=http://localhost:8088
```

## Структура

- `src/auth` — аутентификация, сессия, API-запросы
- `src/components` — переиспользуемые UI-компоненты
- `src/modules` — модули по ролям и бизнес-областям
- `src/styles` — глобальные стили
