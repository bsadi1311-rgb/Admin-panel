# FastCart Admin Panel

Административная панель для управления интернет-магазином электроники.
Полное техническое задание: [TZ_FastCart_AdminPanel.md](TZ_FastCart_AdminPanel.md).

## Стек

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · shadcn/ui · Redux Toolkit · React Router · Axios · React Hook Form + Zod · i18next · Recharts · TipTap · Framer Motion.

## Требования

- Node.js ≥ 20
- npm ≥ 10

## Установка

```bash
npm install
cp .env.example .env   # затем при необходимости отредактируйте значения
```

### Переменные окружения

| Переменная | Назначение |
|---|---|
| `VITE_API_URL` | Базовый URL REST API |
| `VITE_IMAGE_URL` | Базовый URL для изображений |
| `VITE_APP_NAME` | Название приложения |

Файлы `.env.development` и `.env.production` уже добавлены. `.env` в `.gitignore`.

## Скрипты

| Команда | Действие |
|---|---|
| `npm run dev` | Dev-сервер (Vite) |
| `npm run build` | Production-сборка (tsc + vite) |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint с автофиксом |
| `npm run format` | Prettier (форматирование) |
| `npm run format:check` | Prettier (проверка) |
| `npm run typecheck` | Проверка типов TypeScript |

## Архитектура

Feature-Based, path alias `@` → `./src`. Подробно — §3 ТЗ.

## Прогресс разработки

Ведётся через слэш-команды Claude Code:

- `/start` — начать сессию: читает дорожную карту и продолжает с места остановки.
- `/stop` — завершить сессию: подводит итог и сохраняет прогресс для следующего раза.

Дорожная карта: [.claude/ROADMAP.md](.claude/ROADMAP.md) · Прогресс: [.claude/PROGRESS.md](.claude/PROGRESS.md).
