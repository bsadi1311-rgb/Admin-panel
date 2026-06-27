# 🗺️ Дорожная карта — FastCart Admin Panel

> Источник истины: [TZ_FastCart_AdminPanel.md](../TZ_FastCart_AdminPanel.md)
> Прогресс сессий: [PROGRESS.md](PROGRESS.md)
>
> **Легенда:** `[ ]` — не начато · `[~]` — в работе · `[x]` — готово
> Обновляется командой `/stop` в конце каждой сессии.

---

## Этап 1 — Подготовка окружения ✅
- [x] Инициализировать Vite + React 19 + TypeScript (strict)
- [x] Установить Tailwind CSS + настроить токены/тему
- [x] Подключить shadcn/ui
- [x] Настроить path alias `@` → `./src` (vite.config.ts + tsconfig.json)
- [x] ESLint + Prettier (запрет `any`)
- [x] `.env.development`, `.env.production`, `.env.example`; `.env` в `.gitignore`
- [x] `README.md` с инструкцией по запуску

## Этап 2 — Архитектура ✅
- [x] Структура папок по Feature-Based (см. §3.2 ТЗ)
- [x] Redux store (`redux/store.ts`) + типизированные хуки
- [x] Axios instance + request/response interceptors (§4.1–4.3)
- [x] React Router (`createBrowserRouter`) + lazy + Suspense каркас
- [x] Базовые типы: `ApiResponse<T>`, `PagedResponse<T>`, enum-ы статусов (§19)
- [x] Dev-прокси `/api` в vite.config (обход CORS, §22 п.7)

## Этап 3 — Авторизация ✅
- [x] `authSlice` + thunks (login, logout, refreshAuth)
- [x] `auth.api.ts` → `POST /Account/login`
- [x] Login page + Zod-валидация
- [x] Forgot / Reset Password (UI-заглушки — эндпоинтов нет)
- [x] `AuthProvider` (декод JWT, проверка `exp` и роли `Admin`)
- [x] `ProtectedRoute`

## Этап 4 — Layouts ✅
- [x] `AuthLayout` (50/50, mobile-адаптив)
- [x] `DashboardLayout` (Header + Sidebar + Main)
- [x] Header (логотип, поиск, уведомления, профиль-dropdown)
- [x] Sidebar (Dashboard/Orders/Products/Other/Users, активный пункт, бейджи)
- [x] MobileMenu (Drawer на `< lg`)

## Этап 5 — UI Kit (`components/ui/`) ✅
- [x] Button, Input, Textarea, Select, Checkbox, Radio, Switch
- [x] Badge / StatusBadge, Modal/Dialog, Drawer, Tabs, Dropdown, Avatar
- [x] Pagination, Breadcrumb, Search
- [x] Loader, Skeleton, Spinner, Empty, Toast
- [x] FileUploader (Drag&Drop), ColorPicker, TagInput, RichTextEditor (TipTap)
- [x] StatCard, DataTable
- [x] LanguageSwitcher, ThemeSwitcher

## Этап 6 — Dashboard (`/`) ✅
- [x] Stat-карточки (Sales/Cost/Profit) — моки (нет API)
- [x] Sales Revenue (Recharts, линейный график)
- [x] Top selling products
- [x] Recent Transactions (таблица + бейджи)
- [x] Top Products by Units Sold

## Этап 7 — Products List (`/products`) ✅
- [x] `productSlice` + thunks (fetchProducts...)
- [x] `product.api.ts` → `GET /Product/get-products`
- [x] Таблица, поиск (debounce 300ms), фильтры, пагинация
- [x] Empty state

## Этап 8 — Product Add/Edit (`/products/new`, `/products/:id/edit`) ✅
- [x] Форма (React Hook Form + Zod), breadcrumb, Cancel/Save
- [x] Information: name, code, RichText (TipTap), Category select, Brand select
- [x] Price-блок: price, discount, count, tax-toggle
- [x] Different Options (динамические опции + chips)
- [x] Colour (radio, `GET /Color/get-colors`) + Create new модалка
- [x] Tags (chips)
- [x] Images Drag&Drop + add/delete image API
- [x] Create/Update: `POST add-product` (multipart), `PUT update-product`

## Этап 9 — Categories (`/other/categories`) ✅
- [x] `categorySlice` + thunks
- [x] Tabs (Categories/Brands/Banners) — `OtherTabs.tsx` shared component
- [x] Grid карточек (адаптив 2→3→4→5), поиск, клиентская пагинация (15/стр)
- [x] Модалка Add/Edit (CategoryName + CategoryImage) + Delete внутри модалки

## Этап 10 — SubCategories ✅
- [x] `subCategorySlice` + thunks + CRUD UI (новая вкладка Sub-Categories в OtherTabs, роут `/other/subcategories`)
- [x] Таблица (имя + родительская категория) + панель Add/Edit с Category select

## Этап 11 — Brands (`/other/brands`) ✅
- [x] `brandSlice` + thunks
- [x] Таблица брендов + "Add new brand" форма-панель справа + CRUD

## Этап 12 — Colors ✅
- [x] CRUD через `ColorManagerDialog` (модалка «Manage colours» из формы товара) — add/rename/delete
- [x] `color.api.ts` add/update/delete; `colorHex.ts` (hex из имени — API не хранит цвет)
- [x] Решение: без отдельного `colorSlice` (цвета только в форме товара, состояние локальное)

### + Регистрация (вне нумерации этапов, дополнение к Этапу 3)
- [x] `/register` — RegisterForm (RHF+Zod, confirmPassword), `POST /Account/register`, редирект на login
- [x] Фикс логина: поле `email` → `userName` (API логинится по userName, не по email)
- [x] Флаг `VITE_REQUIRE_ADMIN` — гейт по Admin (в dev off: API выдаёт роль User)

## Этап 13 — Orders (`/orders`, `/orders/:id`) ✅
- [x] UI + моки (`features/orders/{types,mock}.ts`) — эндпоинтов /Order/* нет (§22)
- [x] Список, статусы (Payment/Order бейджи), bulk-checkbox (select-all на странице), пагинация
- [x] Empty state (нет заказов вовсе → большой empty; поиск без результата → inline)
- [x] Order Details + смена статуса (Select, toast-заглушка), поиск, фильтр Newest/Oldest, delete (одиночный/bulk)

## Этап 14 — Banners (`/other/banners`) ✅
- [x] UI + заглушки (эндпоинтов /Banner/* нет, §22) — Save показывает toast
- [x] Main sliders (FileUploader + Subtitle/Title)
- [x] Banner (upload single + Categories select из API + countdown 4 поля + Title)

## Этап 15 — Users (`/users`) ✅
- [x] `userSlice` + thunks (fetchUsers/deleteUser/assignRole/revokeRole)
- [x] `user.api.ts` → `GET /UserProfile/get-user-profiles` + add/remove-role + delete
- [x] Таблица (avatar+initials/имя/email/phone/role-бейджи/действия), поиск (server-side), пагинация
- [x] Смена роли (диалог с Switch по каталогу ролей), удаление (ConfirmDialog)

## Этап 16 — i18n + Theme 🔶 (инфраструктура готова, переводы частично)
- [x] i18next + react-i18next, конфиг `src/i18n`, локали en/ru/tj
- [x] LanguageSwitcher связан с i18n.changeLanguage + languageSlice; init в main.tsx
- [x] Переведено: навигация, Header, Auth (login/register/layout), заголовки Products/Orders/Users + empty/поиск, OtherTabs (4 страницы), Dashboard, Categories (полностью: тулбар/модалка/ConfirmDialog)
- [ ] ⏳ Осталось вынести в `t()`: SubCategories/Brands/Banners, формы ProductForm/OrderDetails, toast-сообщения
- [x] `themeSlice` + ThemeProvider (Light/Dark, CSS-переменные) — работает с Этапа 4
- [x] `languageSlice`, сохранение в localStorage

## Этап 17 — Адаптивность ✅
- [x] Прогон по брейкпоинтам 320 / 768 / 1024 / 1440
- [x] Sidebar→Drawer (готов с Этапа 4), таблицы→карточки (card-режим в DataTable < md), формы в одну колонку (lg:grid-cols стекаются)
- [x] Grid категорий приведён к 1→2→3→5 (ТЗ §13)

## Этап 18 — QA / Polish
- [ ] Framer Motion (модалки, drawer, списки)
- [ ] Hover/Active/Focus по Figma, transitions
- [ ] ErrorBoundary
- [ ] Lighthouse ≥ 90 (Perf/A11y/Best Practices)
- [ ] Финальная проверка по §21 «Критерии приёмки»

---

## ⚠️ Блокеры от бэкенда (см. §22 ТЗ)
Эти разделы делаем на UI + моках, пока нет эндпоинтов:
- Orders (`/Order/*`)
- Banners (`/Banner/*`)
- Dashboard analytics (`/Dashboard/*`)
- Forgot / Reset Password (`/Account/forgot-password`, `/reset-password`)
- Tags API, Notifications API
- CORS для localhost
