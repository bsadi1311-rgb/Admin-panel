# 📌 Прогресс проекта — FastCart Admin Panel

> Этот файл — память между сессиями. Читается командой `/start`, обновляется командой `/stop`.
> Никогда не редактируй вручную во время работы — пусть `/stop` ведёт его.

---

## 🎯 Текущий статус
- **Активный этап:** Этап 18 — QA/Polish (остался i18n-догон опционально)
- **Прогресс:** 17 / 18 этапов (i18n-переводы частичны — догнать в любой момент)
- **Последняя сессия:** 2026-06-27

## ⏭️ Следующие шаги (с чего начать)
1. **Этап 16 — i18n + Theme:** установить i18next + react-i18next, конфиг en/ru/tj, провайдер, вынести хардкод-тексты в `t('key')` (LanguageSwitcher уже диспатчит languageSlice — связать с i18n.changeLanguage). Тема Light/Dark уже работает — проверить/финализировать. Объём текстов большой → возможно постранично.
2. **Этап 17 — Адаптивность:** прогон 320/768/1024/1440; sidebar→drawer (есть), таблицы overflow-x (есть), формы в 1 колонку.
3. **Этап 18 — QA/Polish:** Framer Motion (модалки/drawer), ErrorBoundary, Lighthouse ≥90, §21.

> ⚠️ Урок: ПЕРЕД написанием типов под API — проверять реальный ответ живым curl-запросом (с токеном, если нужно). Профили юзеров так и проверены: `data` — массив, роли в `userRoles[]`, get-user-roles = 403 для не-админа.

## 🚧 Открытые вопросы / блокеры
- Ждём от бэкенда эндпоинты: Orders, Banners, Dashboard analytics, Forgot/Reset Password, Tags, Notifications (см. §22 ТЗ).
- CORS: ✅ решено dev-прокси (`/api` в vite.config, `VITE_API_URL=/api` в dev).

## 📝 Решения по архитектуре (накопительно)
- Vite 8 + React 19.2 + TypeScript 6, `strict: true`.
- Tailwind **v4** (через `@tailwindcss/vite`, без `tailwind.config.js`). Токены тем — CSS-переменные в `src/index.css` (`:root` / `.dark`), маппинг через `@theme inline`. Значения цветов — плейсхолдеры, уточнить по Figma.
- shadcn/ui (стиль new-york). `paths` для alias `@` продублированы в корневом `tsconfig.json` — иначе shadcn CLI не находит alias и создаёт файлы в литеральной папке `@/`.
- Линтер — ESLint flat config (+ typescript-eslint), не oxlint из дефолтного шаблона. Prettier: без `;`, одинарные кавычки.
- Убран `erasableSyntaxOnly` из tsconfig.app.json — он запрещал TS `enum`, а §19 требует enum.
- Axios на 401: полный редирект через `window.location.assign('/login')` — это сбрасывает Redux при перезагрузке и избегает циклического импорта axios↔store. Реального `authSlice.reset()` пока нет (Этап 3).
- Все env читаются только через `@/config/env`; пути — через `@/constants/routes`; ключи localStorage — `@/constants/storage`.
- Роутер: вложенность AuthLayout → public-страницы; ProtectedRoute → DashboardLayout → admin-страницы. `ProtectedRoute` сейчас passthrough-заглушка (логика — Этап 3).
- Страницы-заглушки (`src/pages/*`) содержат временный текст «(Этап N)» — заменяются на своих этапах; i18n будет в Этапе 16.
- Auth: формат `/Account/login` = `{ userName, password }` (Swagger: LoginDto); ответ-конверт `{ data, errors, statusCode }` подтверждён живым запросом. UI-поле Email → в API как `userName`. Токен извлекается защитно (строка или `data.token/accessToken`).
- Bootstrap авторизации — синхронно в `initialState` среза auth (не в useEffect): новое правило ESLint `react-hooks/set-state-in-effect` запрещает setState в эффекте, и так нет мигания.
- `FormEvent`/`FormEventHandler` из React помечены deprecated в типах React 19 — IDE даёт Hint, на сборку не влияет; используем `FormEventHandler`.
- Sidebar/Header — тёмные в обеих темах, отдельные токены `--sidebar*` в index.css. Цвета-плейсхолдеры, финал по Figma.
- UI Kit: shadcn кладёт компоненты в `components/ui`; кастомные — в `components/common`. TipTap StarterKit v3 уже включает Underline+Link (отдельные пакеты удалены, иначе runtime «Duplicate extension»). Подключён `@tailwindcss/typography` (`@plugin` в index.css) для рендера списков редактора.
- Тексты в коде пока на английском/русском напрямую (i18n — Этап 16), кроме мест с явными toast-сообщениями.

---

## 🗒️ История сессий
> Новые записи добавляет `/stop` сверху вниз (новые — внизу).

<!-- SESSION-LOG-START -->

### Сессия — 2026-06-27
- **Сделано:** Развёрнут проект (Vite 8 + React 19.2 + TS strict); Tailwind v4 с токенами Light/Dark; path alias `@`; shadcn/ui (Button); ESLint flat + Prettier (запрет `any`); env-файлы + `.gitignore`; README. Настроена сама автоматизация: `/start`, `/stop`, ROADMAP, PROGRESS.
- **Этап:** Этап 1 — Подготовка окружения (завершён).
- **Дальше:** Этап 2 — структура папок, Redux store, Axios + interceptors, Router, базовые типы.
- **Заметки:** `typecheck`/`build`/`lint` — зелёные (1 ожидаемый warning в shadcn-button). Alias-дубль в корневом tsconfig обязателен для shadcn CLI.

### Сессия — 2026-06-27 (#2)
- **Сделано:** Этап 2 целиком. Базовые типы (`ApiResponse`/`PagedResponse`) + enum-ы (§19); константы routes/storage + `config/env`. Redux store + типизированные хуки + срезы theme/language/loading. Axios instance с request/response interceptors (Bearer, multipart, 401/403/404/500/network). Каркас React Router: `createBrowserRouter`, 13 lazy-страниц + Suspense/Loader, layout'ы AuthLayout/DashboardLayout, ProtectedRoute-заглушка. ThemeProvider, сборка App/main (Provider + RouterProvider + ToastContainer). Dev-прокси `/api`. Полная структура папок §3.2.
- **Этап:** Этап 2 — Архитектура (завершён).
- **Дальше:** Этап 3 — Auth: authSlice + thunks, auth.api, Login (RHF+Zod), AuthProvider, реальный ProtectedRoute, декод JWT.
- **Заметки:** `typecheck`/`build`/`lint` зелёные (1 штатный warning shadcn), dev-сервер стартует, code-splitting подтверждён. Убран `erasableSyntaxOnly` (мешал enum). CORS закрыт dev-прокси.

### Сессия — 2026-06-27 (#3, Этапы 3–5)
- **Сделано:**
  - **Этап 3 (Auth):** `utils/jwt.ts` (декод без либ, нормализация .NET-claim'ов), `auth.api.ts`, `auth.thunks.ts` (login), `authSlice` (+bootstrap из localStorage), `AuthProvider` (sync logout между вкладками), реальный `ProtectedRoute` (token+exp+Admin), `useAuth`, Login (RHF+Zod, show/hide), Forgot/Reset заглушки.
  - **Этап 4 (Layouts):** `Logo`, `ThemeSwitcher`, `SidebarNav`, `Sidebar`, `Header` (поиск/уведомления/профиль-dropdown с Logout), `MobileMenu` (Sheet-drawer), `DashboardLayout`, `AuthLayout` (50/50). Токены `--sidebar*`, `constants/navigation.ts`.
  - **Этап 5 (UI Kit):** shadcn-примитивы (textarea/select/checkbox/radio/switch/tabs/dialog/alert-dialog/skeleton/breadcrumb/pagination/tooltip и др.) + кастомные `DataTable`, `Pagination`, `StatusBadge`, `StatCard`, `Empty`, `Spinner`, `SearchInput`, `FileUploader`, `TagInput`, `ColorPicker`, `RichTextEditor` (TipTap), `ConfirmDialog`, `LanguageSwitcher`; хук `useDebounce`.
- **Этап:** Этапы 3, 4, 5 — завершены.
- **Дальше:** Этап 6 — Dashboard (StatCard'ы, Recharts-график, таблицы на DataTable). Поставить `recharts`.
- **Заметки:** Все три этапа — typecheck/lint/build зелёные (штатные shadcn-warning). Память была рассинхронизирована (шли 3→4→5 без `/stop`) — синхронизировано этой записью.

### Сессия — 2026-06-27 (#4, Этапы 6–8)
- **Сделано:**
  - **Этап 6 (Dashboard):** `features/dashboard/{types,mock,components}` — StatCards (Sales/Cost/Profit + моки), SalesRevenueChart (Recharts LineChart, custom `ChartTooltipProps` — Recharts v3 сломал `TooltipProps<number,string>`), TopSellingProducts, RecentTransactions (DataTable+StatusBadge), TopProductsByUnits. `DashboardPage` — адаптивная сборка 3+2 колонок.
  - **Этап 7 (Products List):** `types/product.ts` (`ProductListItem`, `GetProductsParams`), `api/product.api.ts` (`getProducts`, `deleteProduct`), `redux/thunks/product.thunks.ts` (fetchProducts+deleteProduct), `redux/slices/productSlice.ts` (status/deleteStatus/items/pagination), `redux/store.ts` — productReducer подключён. `ProductsPage` — SearchInput (debounce 300ms, page-reset в handler не в effect), DataTable (img+name/Inventory/Category/Price/Actions), Pagination+totalRecord, Empty state (PackageCheck), ConfirmDialog для удаления (async dispatch+fulfilled.match без useEffect).
  - **Этап 8 (Product Form):** `types/catalog.ts` (CategoryItem/SubCategoryItem/BrandItem/ColorItem), `types/product.ts` +ProductDetail+UpdateProductParams, `api/{category,brand,color}.api.ts`, обновлён `product.api.ts` (getProductById/addProduct/updateProduct/addImages/deleteImage), `features/products/product-form.schema.ts` (Zod v4 `error:` вместо `invalid_type_error:`, `z.number()` + `valueAsNumber:true` вместо `z.coerce` — иначе Resolver<unknown>), `ProductFormPage` — 2-колоночный layout (Information+Price+Options слева / Color+Tags+Images справа), RHF+zodResolver, Controller для colorId/subCategoryId/brandId/description/hasDiscount, `useWatch` вместо `watch` (React Compiler compatible), создание (POST multipart FormData) и редактирование (PUT query params + отдельный POST для новых images), dialog «Create new color».
- **Этап:** Этапы 6, 7, 8 — завершены.
- **Дальше:** Этап 9 — Categories (tabs Other, grid, modal).
- **Заметки:** typecheck/lint/build зелёные. Ключевые fix'ы: Recharts v3 custom tooltip props; `z.coerce.number()` → `z.number()` + `valueAsNumber`; `watch` → `useWatch`; Zod v4 `error:` не `invalid_type_error:`.

### Сессия — 2026-06-27 (#5, Этапы 9–11)
- **Сделано:**
  - **Этап 9 (Categories):** `OtherTabs.tsx` (shared NavLink-табы Categories/Sub-Categories/Brands/Banners), CRUD в `category.api.ts` (add/update multipart, delete), `category.thunks.ts` + `categorySlice` (items + mutateStatus, thunk возвращает свежий список после add/update). `CategoriesPage` — grid 2→3→4→5, клиентский поиск+пагинация (15/стр), модалка Add/Edit (name + file preview), Delete внутри edit-модалки.
  - **Этап 11 (Brands):** `brand.api.ts` CRUD (query-params), `brand.thunks.ts` + `brandSlice`. `BrandsPage` — DataTable слева + панель Add/Edit справа (переключается по клику ✏️), ConfirmDialog на удаление.
  - **Этап 10 (SubCategories):** новый роут `/other/subcategories` + вкладка в OtherTabs (отступление от ТЗ §5.2, где только 3 таба — но Этап 10 требует CRUD UI, а карты роутов для него нет). CRUD добавлен в `category.api.ts` (SubCategory/* — query-params, без изображения, поля CategoryId+SubCategoryName), `subcategory.thunks.ts` + `subCategorySlice`. `SubCategoriesPage` — таблица (имя + родительская категория, имя резолвится через map categoryId→name) + панель Add/Edit с Category select.
- **Этап:** Этапы 9, 10, 11 — завершены. Прогресс 11/18.
- **Дальше:** Этап 12 (Colors) — расширить модалку в ProductFormPage или отдельная вкладка.
- **Заметки:** typecheck/lint/build зелёные. Паттерн mutate-thunk: add/update возвращают перезапрошенный список (`refetch*`), delete — id для локального filter. Все мутации сбрасывают mutateStatus через `reset*Mutate` после toast.

### Сессия — 2026-06-27 (#6, Регистрация + Этап 12)
- **Сделано:**
  - **Регистрация + фикс auth (проверено живыми curl-запросами к API):** `/register` (RegisterForm RHF+Zod с confirmPassword, RegisterPage, register thunk, `POST /Account/register` → toast + редирект на login). Нашёл 3 несоответствия реального API: (1) login по email → **400**, API логинит по `userName` → форма логина переведена с поля email на userName (schema/form/thunk/type), (2) саморегистрация выдаёт роль **"User"**, а ProtectedRoute требовал Admin → введён флаг `VITE_REQUIRE_ADMIN` (dev=false пускает любого, prod=true), (3) вместе они ломали связку register→login→панель. Проверено: register 200, login по userName 200 + JWT (в т.ч. через dev-прокси :5175), JWT декодится (role=User).
  - **Этап 12 (Colors):** `ColorManagerDialog` (модалка «Manage colours» из формы товара — список с swatch + add/rename/delete + ConfirmDialog), `colorHex.ts` (резолв hex из имени — API хранит только ColorName), `color.api.ts` +updateColor/deleteColor. Заменил старую inline-модалку «Create new» в ProductFormPage. Без `colorSlice` — состояние локальное в форме (выбор пользователя «только модалка»).
- **Этап:** Этап 12 — завершён. Прогресс 12/18.
- **Дальше:** Этап 13 (Orders) — UI + моки (эндпоинтов нет).
- **Заметки:** typecheck/lint/build зелёные. ⚠️ Отклонение от ТЗ §7.1: поле логина «Email»→«Username» (требование реального API). `/Account/register` в Swagger помечен опционально/❌, но живой запрос вернул 200.

### Сессия — 2026-06-27 (#7, Этап 13)
- **Сделано:** **Orders** — `features/orders/{types,mock}.ts` (6 моков, эндпоинтов /Order/* нет). `OrdersPage`: empty-state (нет заказов → большой «No Orders Yet» с receipt; поиск без результата → inline), таблица на DataTable с колонкой-чекбоксом (select-all на текущей странице, stopPropagation на ячейке чтобы не триггерить onRowClick→детали), StatusBadge для Payment/Order, поиск (debounce 300), фильтр Newest/Oldest (DropdownMenu), пагинация (5/стр) + Results, удаление одиночное и bulk (ConfirmDialog, deleteTarget: 'bulk'|id|null). `OrderDetailsPage`: поиск заказа по :id из моков, карточка items+total, блок customer (email/phone/address), смена Order status через Select + Save (toast-заглушка, PUT появится от бэка). Маршрут — id без `#` (отображается как `#{id}`).
- **Этап:** Этап 13 — завершён. Прогресс 13/18.
- **Дальше:** Этап 14 (Banners) — UI + заглушки (эндпоинтов нет).
- **Заметки:** typecheck/lint/build зелёные. Без `orderSlice` — данные локальные (моки), как и Dashboard. Паттерн «select-all на странице» + Set<string> для выбранных.

### Сессия — 2026-06-27 (#8, Этап 14 + критический фикс продукта)
- **Сделано:**
  - **Этап 14 (Banners):** `BannersPage` — две колонки. Main sliders (FileUploader multiple + Subtitle/Title + Save). Banner (FileUploader single + Categories select из `categoryApi.getCategories` + countdown 4 поля days/hours/minutes/seconds с маской 2 цифры + Title + Save). OtherTabs сверху. Эндпоинтов /Banner/* нет — Save = toast-заглушка.
  - **🔴 Критический фикс несоответствия Product API ↔ типов** (юзер заметил «img не показывает»). Проверил живой API: (1) `GET /Product/get-products` отдаёт `data` как **объект** `{products[], colors[], brands[], minMaxPrice}`, а не массив — thunk читал `data.data` как массив → список не наполнялся; (2) поле картинки — `image` (одно имя файла, напр. `abc.jpg`), а не `images[{imageUrl}]`; (3) поля `quantity` (не `count`), `categoryId`, без `brandName`; (4) `GET /Product/get-product-by-id` отдаёт `images:[{id, images}]` и `brand`/`color` **строками** (без id). Полный URL картинки = `https://store-api.softclub.tj/images/<file>` (проверено curl → 200). Старый `productImageUrl` склеивал **без слеша** → 404 — это и была причина невидимых картинок.
    - Переписал `types/product.ts` (ProductListItem с `image`/`quantity`/`categoryId`, `GetProductsData`, `ProductsPagedResponse`, `ProductDetail` с `brand`/`color` строками и `images:[{id,images}]`, RefColor/RefBrand). `product.api.ts` getProducts → ProductsPagedResponse. Thunk → `data.data?.products`, плюс отдаёт colors/brands. `productSlice` хранит colors/brands. `ProductsPage` — колонки image/quantity/categoryName. Новый util `utils/imageUrl.ts` `resolveImageUrl()` (корректный слеш) — используется в ProductsPage и ProductFormPage. ProductFormPage edit: brand/color строки → резолв в id по справочникам отдельным эффектом через `setValue`; картинки из `img.images`.
  - **⚠️ Важный урок (записан в память [[typecheck-uses-tsc-b]]):** `npx tsc --noEmit` в этом проекте проверяет НОЛЬ файлов (solution-style root tsconfig). Реальная проверка только `tsc -b` / `npm run build`. Прошлые «typecheck ✅» через --noEmit были ложными. IDE-диагностики из хука часто stale.
- **Этап:** Этап 14 — завершён + фикс Product API. Прогресс 14/18.
- **Дальше:** Этап 15 (Users) — проверить реальную схему `GET /UserProfile/get-user-profiles` живым запросом ДО написания типов (урок этой сессии).
- **Заметки:** `tsc -b --force` + eslint + build — зелёные. Картинки товаров теперь грузятся.

### Сессия — 2026-06-27 (#9, Этап 15)
- **Сделано:** **Users** — сначала проверил API живьём (урок прошлой сессии): `GET /UserProfile/get-user-profiles` отдаёт `data` массивом `{userId, userName, image, userRoles:[{id,name}], firstName, lastName, email, phoneNumber, dob}` + пагинация; требует Authorization. `get-user-roles` → **403** для роли User. Создал `types/user.ts`, `api/user.api.ts` (getUsers/deleteUser/addRole/removeRole/getRoles, role-эндпоинты — query params UserId+RoleId), `user.thunks.ts` (fetchUsers/deleteUser/assignRole/revokeRole), `userSlice` (оптимистичное обновление userRoles при assign/revoke), reducer `users` в store. `UsersPage`: таблица (Avatar с AvatarImage+initials fallback, имя=firstName+lastName||userName, email, phone, role-бейджи, действия), серверный поиск (UserName, debounce 300), серверная пагинация, удаление (ConfirmDialog), диалог «Manage roles» с Switch по каталогу ролей (каталог собирается из userRoles всех загруженных юзеров, т.к. get-user-roles=403). Картинки юзеров через resolveImageUrl с fallback на инициалы (на /images/ они часто 404).
- **Этап:** Этап 15 — завершён. Прогресс 15/18.
- **Дальше:** Этап 16 (i18n + Theme).
- **Заметки:** `tsc -b --force` + eslint + build — зелёные. Проверка типов теперь строго через `tsc -b` [[typecheck-uses-tsc-b]].

### Сессия — 2026-06-27 (#10, Этап 16 — i18n инфра)
- **Сделано:** Установлен i18next + react-i18next. `src/i18n/index.ts` (init, fallback en, чтение языка из localStorage через STORAGE_KEYS.LANG), локали `src/i18n/locales/{en,ru,tj}.json` (namespaces nav/common/header/auth/products/orders/categories/users/banners). Импорт `@/i18n` в main.tsx. LanguageSwitcher теперь зовёт и `dispatch(setLanguage)` и `i18n.changeLanguage`. Переведено через `t()`: NAV_ITEMS (labelKey→nav.*) + SidebarNav, Header (поиск/Profile/Logout), AuthLayout (welcome), LoginPage/RegisterPage заголовки, LoginForm/RegisterForm (все лейблы+кнопки+ссылки), заголовки+empty+поиск Products/Orders/Users.
- **Этап:** Этап 16 — инфраструктура готова, переводы частично (chrome+auth+3 заголовка). Прогресс ~15.5/18.
- **Дальше:** догнать `t()` в Categories/SubCategories/Brands/Banners/Dashboard/ProductForm/OrderDetails + toast/ConfirmDialog, затем Этап 17 (адаптивность) и 18 (QA). Тема Light/Dark уже рабочая.
- **Заметки:** `tsc -b` + build зелёные; dev-сервер стартует (HTTP 200). Lint: только 3 штатных shadcn fast-refresh warning (badge/button/tabs). NAV_ITEMS теперь хранит `labelKey` вместо `label`.

### Сессия — 2026-06-27 (#11, Этап 16 — догон переводов)
- **Сделано:** Расширил i18n-покрытие: OtherTabs (labelKey→categories.*, виден на 4 страницах), DashboardPage заголовок, CategoriesPage полностью (тулбар Add new/поиск/Results, empty, модалка Add/Edit, кнопки Save/Cancel/Create/Delete, ConfirmDialog). Добавил ключи categories.* (addCategory/editCategory/addNewCategory/selectImage/changeImage/searchPlaceholder/noneTitle/noneFound/deleteTitle/deleteDescription) в en/ru/tj.
- **Этап:** Этап 16 — переводы существенно расширены (chrome+auth+Products/Orders/Users+OtherTabs+Dashboard+Categories). Осталось: SubCategories/Brands/Banners/ProductForm/OrderDetails/toasts.
- **Дальше:** добить остаток t() ИЛИ перейти к Этапу 17 (адаптивность) — решить с пользователем. Инфра i18n полностью рабочая.
- **Заметки:** `tsc -b` + build зелёные, изменённые файлы lint-чисты. Перед стартом проверил билд после внешних правок product-слоя (get-products теперь отдаёт объект {products,colors,brands,minMaxPrice}, добавлены RefColor/RefBrand, productSlice хранит colors/brands для фильтров) — компилируется.

### Сессия — 2026-06-27 (#12, Этап 17 — адаптивность)
- **Сделано:** Главное — card-режим в общем `DataTable`: на `< md` строки рендерятся карточками (label=col.header если строка, value=col.render, иначе value на всю ширину), на `≥ md` — обычная таблица (`hidden md:block`). Prop `mobileCards` (default true). Работает сразу на Products/Orders/Users/SubCategories/Brands/Dashboard-таблицах. Сетка категорий приведена к ТЗ §13: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5`. Аудит двухколоночных layout'ов (ProductForm/SubCategories/Banners/OrderDetails/Brands) — все используют `lg:grid-cols-*`, корректно стекаются в 1 колонку на mobile. Sidebar→Drawer уже был с Этапа 4.
- **Этап:** Этап 17 — завершён. Прогресс 17/18.
- **Дальше:** Этап 18 (QA/Polish): ErrorBoundary, Framer Motion на модалки/drawer, Lighthouse ≥90, проверка §21. Опционально — догнать i18n-переводы (SubCategories/Brands/Banners/ProductForm/OrderDetails/toasts).
- **Заметки:** `tsc -b` + lint + build зелёные. `max-w-[120px]` → `max-w-30` (каноничный Tailwind-класс).

<!-- SESSION-LOG-END -->
