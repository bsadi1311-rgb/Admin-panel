# Техническое задание (ТЗ)

## Проект: FastCart Admin Panel

**Версия:** 1.0
**Дата:** 26.06.2026
**Тип:** Production-Ready Admin SPA
**Заказчик:** —
**Исполнитель:** —

---

## 1. Общая информация

### 1.1. Назначение

**FastCart Admin Panel** — административная панель для управления интернет-магазином электроники. Через панель администратор управляет товарами, категориями, подкатегориями, брендами, цветами, заказами, баннерами и пользователями.

**Конечный пользователь:** администратор магазина (роль `Admin`).

### 1.2. Цели

- Pixel-perfect реализация дизайна из Figma.
- Полная интеграция с REST API (`https://store-api.softclub.tj`).
- Production-ready кодовая база.
- Поддержка тем (Light/Dark) и языков (EN/RU/TJ).
- Полная адаптивность (Mobile → Desktop).

### 1.3. Источники

| Источник | Ссылка |
|---|---|
| Figma | https://www.figma.com/design/S2zwtMUvHvp4bjOjBmWtF0/Ecommerce?node-id=14-4568&p=f&t=KadIE4qqk88V92lf-0 |
| Swagger | https://store-api.softclub.tj/swagger/v1/swagger.json |
| Base API URL | https://store-api.softclub.tj |

---

## 2. Технологический стек

| Категория | Технология |
|---|---|
| Framework | React 19 |
| Язык | TypeScript (strict mode) |
| Bundler | Vite |
| Стили | Tailwind CSS |
| UI Kit | shadcn/ui |
| State Management | Redux Toolkit + createAsyncThunk |
| Routing | React Router DOM v6+ (createBrowserRouter) |
| HTTP-клиент | Axios + interceptors |
| Формы | React Hook Form + Zod |
| Уведомления | React Toastify |
| Анимации | Framer Motion |
| Иконки | Lucide React |
| i18n | i18next + react-i18next |
| Графики | Recharts |
| Rich Text | TipTap |
| Линтинг | ESLint + Prettier |

### Запрещено

- Использовать `any` в TypeScript.
- Хардкодить URL, тексты, цвета.
- Менять дизайн от Figma.
- Использовать сторонние API кроме указанного.

---

## 3. Архитектура

### 3.1. Принципы

- **Feature-Based Architecture** — код группируется по бизнес-фичам.
- **SOLID, DRY, KISS**.
- Переиспользуемые компоненты, кастомные хуки.
- Чёткое разделение слоёв: UI / State / API / Domain.

### 3.2. Структура папок

```
src/
├── api/
│   ├── axios.ts                # Axios instance + interceptors
│   ├── auth.api.ts
│   ├── product.api.ts
│   ├── category.api.ts
│   ├── subcategory.api.ts
│   ├── brand.api.ts
│   ├── color.api.ts
│   ├── profile.api.ts
│   ├── order.api.ts            # (когда появится в Swagger)
│   └── banner.api.ts           # (когда появится в Swagger)
│
├── assets/
│
├── components/
│   ├── ui/                     # shadcn/ui компоненты
│   ├── common/                 # ThemeSwitcher, LanguageSwitcher, Logo, ...
│   ├── layout/                 # Header, Sidebar, MobileMenu
│   ├── forms/                  # LoginForm, ProductForm, BrandForm, ...
│   ├── loaders/                # Loader, Spinner
│   └── skeletons/              # Skeleton-компоненты
│
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── products/
│   ├── orders/
│   ├── categories/
│   ├── subcategories/
│   ├── brands/
│   ├── colors/
│   ├── banners/
│   └── users/
│
├── pages/                      # Страницы (lazy-loaded)
├── layouts/                    # AuthLayout, DashboardLayout
├── providers/                  # AuthProvider, ThemeProvider, I18nProvider
├── hooks/                      # useAuth, useDebounce, usePagination, ...
│
├── redux/
│   ├── store.ts
│   ├── slices/
│   └── thunks/
│
├── services/
├── types/                      # Типы API
├── interfaces/                 # Интерфейсы домена
├── constants/                  # routes, statuses, roles
├── utils/
├── helpers/
├── routes/
│
├── translations/
│   ├── en/
│   ├── ru/
│   └── tj/
│
├── App.tsx
└── main.tsx
```

### 3.3. Path alias

Настроить `@` → `./src` в `vite.config.ts` и `tsconfig.json`.

```ts
import Button from "@/components/ui/button";
```

---

## 4. API-интеграция

### 4.1. Axios Instance (`src/api/axios.ts`)

```ts
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});
```

### 4.2. Request Interceptor

- Подставляет `Authorization: Bearer <token>` из Redux/localStorage.
- Для загрузки файлов меняет header на `multipart/form-data`.

### 4.3. Response Interceptor

- Разворачивает стандартный ответ API (`{ data, errors, statusCode }`).
- При `statusCode === 401`:
  1. Удалить токен из `localStorage`.
  2. Очистить Redux (`authSlice.reset()`).
  3. Редирект на `/login`.
  4. Toast «Сессия истекла».
- При других ошибках — toast с текстом из `errors[0]`.

### 4.4. JWT-авторизация

- Токен хранится в `localStorage` (ключ `fastcart_admin_token`).
- Декодирование payload для получения роли, имени, email, `exp`.
- При загрузке приложения `AuthProvider` проверяет токен и его срок действия.
- Доступ к панели только для роли `Admin`. Пользователи с другими ролями → редирект на `/login` с toast «Недостаточно прав».

### 4.5. Формат ответа API

```json
{
  "data": <T> | null,
  "errors": string[],
  "statusCode": number,
  "pageNumber"?: number,
  "pageSize"?: number,
  "totalPage"?: number,
  "totalRecord"?: number
}
```

### 4.6. Карта эндпоинтов

#### Account
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| POST | `/Account/login` | Авторизация (возвращает JWT) | ❌ |
| POST | `/Account/register` | Регистрация (для админ-панели — опционально) | ❌ |

#### Product
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/Product/get-products` | Список с фильтрами и пагинацией | ❌ |
| GET | `/Product/get-product-by-id` | Товар по ID | ❌ |
| POST | `/Product/add-product` | Создание (multipart) | ✅ |
| PUT | `/Product/update-product` | Обновление | ✅ |
| POST | `/Product/add-image-to-product` | Добавить изображение | ✅ |
| DELETE | `/Product/delete-image-from-product` | Удалить изображение | ✅ |
| DELETE | `/Product/delete-product` | Удалить товар | ✅ |

**Фильтры `get-products`:** `ProductName`, `MinPrice`, `MaxPrice`, `BrandId`, `ColorId`, `CategoryId`, `SubcategoryId`, `PageNumber`, `PageSize`.

#### Category
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/Category/get-categories` | Список категорий | ❌ |
| GET | `/Category/get-category-by-id` | Категория по ID | ❌ |
| POST | `/Category/add-category` | Создание (multipart, с image) | ✅ |
| PUT | `/Category/update-category` | Обновление (multipart) | ✅ |
| DELETE | `/Category/delete-category` | Удаление | ✅ |

#### SubCategory
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/SubCategory/get-sub-category` | Список | ❌ |
| GET | `/SubCategory/get-sub-category-by-id` | По ID | ❌ |
| POST | `/SubCategory/add-sub-category` | Создание | ✅ |
| PUT | `/SubCategory/update-sub-category` | Обновление | ✅ |
| DELETE | `/SubCategory/delete-sub-category` | Удаление | ✅ |

#### Brand
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/Brand/get-brands` | Список (пагинация) | ❌ |
| GET | `/Brand/get-brand-by-id` | По ID | ❌ |
| POST | `/Brand/add-brand` | Создание | ✅ |
| PUT | `/Brand/update-brand` | Обновление | ✅ |
| DELETE | `/Brand/delete-brand` | Удаление | ✅ |

#### Color
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/Color/get-colors` | Список (пагинация) | ❌ |
| GET | `/Color/get-color-by-id` | По ID | ❌ |
| POST | `/Color/add-color` | Создание | ✅ |
| PUT | `/Color/update-color` | Обновление | ✅ |
| DELETE | `/Color/delete-color` | Удаление | ✅ |

#### UserProfile (управление пользователями)
| Метод | Endpoint | Описание | Auth |
|---|---|---|---|
| GET | `/UserProfile/get-user-profiles` | Список пользователей | ✅ |
| GET | `/UserProfile/get-user-profile-by-id` | По ID | ✅ |
| PUT | `/UserProfile/update-user-profile` | Обновление (multipart) | ✅ |
| DELETE | `/UserProfile/delete-user` | Удалить пользователя | ✅ |
| POST | `/UserProfile/addrole-from-user` | Добавить роль | ✅ |
| DELETE | `/UserProfile/remove-role-from-user` | Удалить роль | ✅ |
| GET | `/UserProfile/get-user-roles` | Список ролей | ✅ |

---

## 5. Маршрутизация

### 5.1. Конфигурация

`createBrowserRouter` + `React.lazy()` + `Suspense` для всех страниц.

### 5.2. Карта роутов

| Путь | Страница | Layout | Доступ |
|---|---|---|---|
| `/login` | LoginPage | AuthLayout | Public |
| `/forgot-password` | ForgotPasswordPage | AuthLayout | Public |
| `/reset-password` | ResetPasswordPage | AuthLayout | Public |
| `/` | DashboardPage | DashboardLayout | Admin |
| `/orders` | OrdersPage | DashboardLayout | Admin |
| `/orders/:id` | OrderDetailsPage | DashboardLayout | Admin |
| `/products` | ProductsPage | DashboardLayout | Admin |
| `/products/new` | ProductFormPage | DashboardLayout | Admin |
| `/products/:id/edit` | ProductFormPage | DashboardLayout | Admin |
| `/other/categories` | CategoriesPage | DashboardLayout | Admin |
| `/other/brands` | BrandsPage | DashboardLayout | Admin |
| `/other/banners` | BannersPage | DashboardLayout | Admin |
| `/users` | UsersPage | DashboardLayout | Admin |
| `*` | NotFoundPage | — | Public |

### 5.3. ProtectedRoute

Компонент `ProtectedRoute.tsx` проверяет:
1. Наличие токена.
2. Валидность токена (`exp`).
3. Роль `Admin` в payload.

Если хотя бы одно условие не выполнено — редирект на `/login`.

---

## 6. Layouts

### 6.1. AuthLayout

- Левая часть (50% ширины): тёмный градиент с логотипом «fastcart» и подписью «Welcome to admin panel».
- Правая часть (50% ширины): форма (Login / Forgot Password / Reset Password).
- На mobile (`< md`): только правая часть, логотип сверху.

### 6.2. DashboardLayout

- **Header** (фиксированный, тёмный):
  - Логотип «fastcart» слева.
  - Глобальный поиск (центр).
  - Иконка уведомлений с бейджем кол-ва (`5`).
  - Профиль: аватар + имя + dropdown (Profile, Logout).
- **Sidebar** (тёмный, фиксированный слева):
  - Dashboard.
  - Orders (с бейджем кол-ва, например `16`).
  - Products.
  - Other.
  - Users.
  - Активный пункт подсвечен (белый фон + тёмный текст).
- **Main**: контент страницы (белый фон).
- **Mobile (`< lg`)**: Sidebar превращается в Drawer (бургер-меню в Header).

---

## 7. Описание страниц

### 7.1. Login (`/login`)

**Поля:**
- `Email` (text).
- `Password` (с иконкой show/hide).

**Кнопки:**
- `Log in` (primary, full-width).
- Ссылка `Forgot password?` → `/forgot-password`.

**Валидация (Zod):**
- Email — формат `email`.
- Password — min 6 символов.

**API:** `POST /Account/login` → сохранить токен → редирект на `/`.

**Состояния:**
- Loading на кнопке во время запроса.
- Toast на ошибке.

---

### 7.2. Forgot Password (`/forgot-password`)

- Кнопка «← Log in» возвращает на `/login`.
- Поле `Email`.
- Кнопка `Send reset link`.

> ⚠️ Эндпоинт `/Account/forgot-password` в Swagger отсутствует — нужен от бэкенда. До этого — UI с toast-заглушкой.

---

### 7.3. Reset Password (`/reset-password`)

- Кнопка «← Log in».
- Поля: `Password`, `Confirm password` (с show/hide).
- Кнопка `Reset`.

**Валидация:** пароли совпадают, min 6 символов.

> ⚠️ Эндпоинт `/Account/reset-password` отсутствует — нужен от бэкенда.

---

### 7.4. Dashboard (`/`)

**Stat-карточки (3 шт.):**
- Sales — `$152k` (иконка тарелки/диаграммы, фон розовый).
- Cost — `$99.7k` (фон оранжевый).
- Profit — `$32.1k` (фон зелёный).

**Sales Revenue:**
- Линейный график по месяцам (Jan–Dec).
- Tooltip при hover: «864 Orders / May».
- Библиотека: **Recharts**.

**Top selling products:**
- Список 5 товаров: миниатюра + название + категория + кол-во продаж.
- Кнопка `See All →` справа.

**Recent Transactions:**
- Таблица: Name / Date / Amount / Status.
- Бейджи: `Paid` (зелёный), `Pending` (серый).

**Top Products by Units Sold:**
- Таблица: Name (миниатюра + название) / Price / Units.

> ⚠️ Эндпоинт `/Dashboard/stats` (для аналитики, графика и топа) в Swagger отсутствует. До его появления — UI с моковыми данными.

---

### 7.5. Orders (`/orders`)

**Empty state** (нет заказов):
- Иконка «receipt».
- Заголовок «No Orders Yet».
- Описание: «All the upcoming orders from your store will be visible in this page. You can add orders by yourself if you sell offline.»
- Кнопка `+ Add order`.

**Список заказов:**
- Заголовок «Orders» + кнопка `+ Add order` справа.
- Поиск, dropdown `Filter: Newest`, иконки Edit / Delete.
- Таблица:
  - Checkbox.
  - Order # (например `#12512B`).
  - Date (например `May 5, 4:20 PM`).
  - Customer.
  - Payment status — бейджи: `Paid` (зелёный), `Pending` (серый).
  - Order Status — бейджи: `Ready` (оранжевый), `Shipped` (фиолетовый), `Received` (синий).
  - Total.
- Bulk-выделение через checkbox в шапке.
- Пагинация (1, 2, 3, … 24) + «274 Results» справа.

**Order Details (`/orders/:id`):**
- Детальная карточка заказа с возможностью изменить статус.

> ⚠️ Эндпоинты `/Order/*` отсутствуют в Swagger. Нужны от бэкенда: GET (list), GET by id, POST, PUT (status), DELETE.

---

### 7.6. Products (`/products`)

**Empty state:**
- Иконка пакета с галочкой.
- Заголовок «Add new products».
- Описание: «Start making sales by adding your products. You can import and manage your products at any time.»
- Кнопка `+ Add product`.

**Список товаров:**
- Заголовок «Products» + кнопка `+ Add order` справа.
- Поиск, `Filter: Newest`, иконки Edit / Delete.
- Таблица:
  - Checkbox.
  - Product — миниатюра + название.
  - Inventory — `96 in stock` или бейдж `Out of Stock`.
  - Category.
  - Price.
  - Action — иконки ✏️ (синяя) / 🗑️ (красная).
- Пагинация + «274 Results».

**API:** `GET /Product/get-products` с параметрами фильтрации.

---

### 7.7. Product Add / Edit (`/products/new`, `/products/:id/edit`)

**Header:**
- Breadcrumb «← Products / Add new».
- Кнопки `Cancel` (outline) и `Save` (primary).

**Левая колонка (Information):**
- `Product name` (text).
- `Code` (text).
- `Description` — Rich Text Editor (Bold, Italic, Underline, Link, Lists, Clear formatting). Библиотека: **TipTap**.
- `Categories` (select) — `GET /Category/get-categories`.
- `Brands` (select) — `GET /Brand/get-brands`.

**Price блок:**
- `Product price` (number).
- `Discount` (number).
- `Count` (number) — кол-во.
- Toggle `Add tax for this product`.

**Different Options (toggle):**
- Включает блок «Options».
- Динамические Option 1, Option 2, …
- Каждый Option имеет массив значений (chips с крестиком).
- Кнопка `+ Add more`.

**Правая колонка:**

*Colour:*
- Радио-выбор цвета (кружки) — `GET /Color/get-colors`.
- Ссылка `✓ Create new` → модалка создания.

*Tags:*
- Input для нового тега + кнопка ✓.
- Chips с крестиком.

*Images:*
- Drag & Drop зона: «Click to upload or drag and drop. SVG, JPG, PNG, or gif maximum 900×400».
- Таблица загруженных файлов: миниатюра / имя / 🗑️.

**API:**
- Создание: `POST /Product/add-product` (multipart).
- Обновление: `PUT /Product/update-product`.
- Управление изображениями: `POST /Product/add-image-to-product`, `DELETE /Product/delete-image-from-product`.

> ⚠️ Эндпоинт для управления тегами в Swagger отсутствует. Уточнить у бэкенда.

---

### 7.8. Categories (`/other/categories`)

**Табы вверху:** `Categories` / `Brands` / `Banners` (активный — Categories).

- Кнопка `+ Add new` (открывает модалку создания категории).
- Поиск (input с иконкой лупы).
- Grid (5 колонок на desktop, адаптивно):
  - Карточка: иконка категории, название снизу, ✏️ (синяя) в правом верхнем углу.
  - При клике на ✏️ — модалка редактирования.
- Пагинация + «274 Results».

**API:** `GET /Category/get-categories`, `POST/PUT/DELETE`.

**Модалка добавления/редактирования:**
- Поле `CategoryName` (text).
- Поле `CategoryImage` (file upload).
- Кнопки `Cancel` / `Create` (или `Save`).

---

### 7.9. Brands (`/other/brands`)

**Табы:** `Categories` / `Brands` / `Banners` (активный — Brands).

- Слева: таблица брендов.
  - Колонки: Brands / Action.
  - Каждая строка: название + ✏️ (синяя) + 🗑️ (красная).
- Справа: карточка «Add new brand».
  - Поле `Brand name`.
  - Кнопка `Create` (primary).

**API:** `GET /Brand/get-brands`, `POST/PUT/DELETE`.

---

### 7.10. Banners (`/other/banners`)

**Табы:** `Categories` / `Brands` / `Banners` (активный — Banners).

**Две колонки:**

*Main sliders (левая):*
- Drag & Drop upload area.
- Таблица слайдов: миниатюра / имя файла / 🗑️.
- Форма: `Subtitle` (text), `Title` (text).
- Кнопка `Save`.

*Banner (правая):*
- Drag & Drop upload area.
- Таблица с одной картинкой.
- Select `Categories`.
- Поле countdown timer: `05d/23h/59m/35s` (формат дни/часы/минуты/секунды).
- Поле `Title`.
- Кнопка `Save`.

> ⚠️ Эндпоинты `/Banner/*` отсутствуют в Swagger. Нужны от бэкенда: GET sliders, POST/PUT/DELETE slider; GET banner, POST/PUT/DELETE banner.

---

### 7.11. Users (`/users`)

- Таблица пользователей: аватар / имя / email / телефон / роль / действия.
- Поиск по username.
- Пагинация.
- Действия: изменить роль, удалить.

**API:** `GET /UserProfile/get-user-profiles`, `PUT/DELETE`, role-management endpoints.

---

### 7.12. 404 Not Found

- Иллюстрация / большой `404`.
- Текст «Page not found».
- Кнопка `Back to Dashboard`.

---

## 8. UI-компоненты

Реализовать в `components/ui/` (база — shadcn/ui):

| Компонент | Назначение |
|---|---|
| Button | Primary / Outline / Ghost / Icon / Danger |
| Input | С label, error, иконкой (поиск, eye для пароля) |
| Textarea | Многострочный ввод |
| Select | Dropdown с поиском |
| Checkbox | С label, для bulk-выделения в таблицах |
| Radio | Группа (выбор цвета) |
| Switch | Toggle (Add tax, Different options) |
| Badge | Статусы (Paid/Pending/Ready/Shipped/Received) |
| Modal / Dialog | Подтверждения, формы |
| Drawer | Mobile sidebar |
| Tabs | Categories/Brands/Banners |
| Dropdown | Профиль, сортировка |
| Avatar | Инициалы + фото |
| Pagination | С `... 24` |
| Breadcrumb | «Products / Add new» |
| Search | Input с лупой |
| Loader | Page-level |
| Skeleton | Per-component |
| Spinner | Inline |
| Empty | Empty state с иконкой |
| Toast | React Toastify wrapper |
| LanguageSwitcher | EN/RU/TJ |
| ThemeSwitcher | Light/Dark |
| FileUploader | Drag & Drop |
| ColorPicker | Кружки цветов |
| TagInput | Поле с chips |
| RichTextEditor | TipTap-обёртка |
| StatCard | Карточка статистики Dashboard |
| DataTable | Универсальная таблица |
| StatusBadge | Цветные бейджи статусов |

---

## 9. Redux Toolkit

### 9.1. Slices

- `authSlice` — user, token, isAuthenticated, role, status.
- `productSlice` — list, current, filters, pagination, status.
- `categorySlice` — list, current, status.
- `subCategorySlice` — list, status.
- `brandSlice` — list, current, status.
- `colorSlice` — list, status.
- `orderSlice` — list, current, filters, pagination, status.
- `bannerSlice` — sliders, banner, status.
- `userSlice` — list, current, roles, status.
- `themeSlice` — `'light' | 'dark'`.
- `languageSlice` — `'en' | 'ru' | 'tj'`.
- `loadingSlice` — глобальный loading-флаг.

### 9.2. AsyncThunk

Все API-вызовы через `createAsyncThunk`. Минимальный набор:

```
login, logout, refreshAuth,
fetchProducts, fetchProductById, createProduct, updateProduct, deleteProduct,
addProductImage, deleteProductImage,
fetchCategories, fetchCategoryById, createCategory, updateCategory, deleteCategory,
fetchSubCategories, createSubCategory, updateSubCategory, deleteSubCategory,
fetchBrands, fetchBrandById, createBrand, updateBrand, deleteBrand,
fetchColors, createColor, updateColor, deleteColor,
fetchUsers, fetchUserById, updateUserProfile, deleteUser,
fetchUserRoles, addRoleToUser, removeRoleFromUser
```

Каждый thunk обрабатывает три состояния: `pending` / `fulfilled` / `rejected`.

---

## 10. Аутентификация и доступ

### 10.1. AuthProvider

`providers/AuthProvider.tsx`:
- При монтировании: прочитать токен из `localStorage`.
- Декодировать payload, проверить `exp` и наличие роли `Admin`.
- Если валиден — записать в Redux. Если нет — очистить.

### 10.2. ProtectedRoute

`routes/ProtectedRoute.tsx`:
- Проверяет `isAuthenticated && role === 'Admin'`.
- Если нет — `<Navigate to="/login" replace />`.

### 10.3. Безопасность

- Токен хранится только в `localStorage`.
- Все защищённые эндпоинты требуют JWT в Header.
- На клиенте дополнительно проверяется роль `Admin` перед действиями (Edit/Delete).
- При выходе — очистка токена и Redux.

---

## 11. Локализация (i18next)

### 11.1. Структура

```
src/translations/
├── en/common.json
├── ru/common.json
└── tj/common.json
```

### 11.2. Правила

- **Никакого хардкода** — все тексты через `t('key')`.
- Default: `en`.
- Сохранение выбора в `localStorage` (`fastcart_admin_lang`).
- Переключатель — в Header.
- Pluralization для счётчиков (`{{count}} order`).

---

## 12. Темизация

- Light / Dark — через `ThemeProvider` + CSS-переменные Tailwind.
- Хранение в `localStorage` (`fastcart_admin_theme`).
- Переключатель в Header.
- Все цвета через токены (`bg-background`, `text-foreground`, `border-border`) — строго по Figma.

---

## 13. Адаптивность

**Mobile-first.** Брейкпоинты Tailwind:

| Префикс | Ширина | Устройство |
|---|---|---|
| default | < 640px | Mobile |
| `sm:` | ≥ 640px | Large mobile |
| `md:` | ≥ 768px | Tablet |
| `lg:` | ≥ 1024px | Laptop |
| `xl:` | ≥ 1280px | Desktop |
| `2xl:` | ≥ 1536px | Large desktop |

### Правила

- Sidebar → Drawer на `< lg`.
- Таблицы → карточки на `< md`.
- Grid категорий: 1 → 2 → 3 → 5 колонок.
- Формы — одна колонка на mobile.

---

## 14. Производительность

- `React.lazy()` + `Suspense` для всех страниц.
- `useMemo` / `useCallback` для дорогих вычислений.
- Code splitting.
- Виртуализация длинных списков (`react-window`) при > 100 элементах.
- Дебаунс поиска (300ms).
- Кеширование запросов в Redux state.
- `loading="lazy"` для изображений.

**Целевые метрики Lighthouse:**
- Performance ≥ 90.
- Accessibility ≥ 90.
- Best Practices ≥ 90.

---

## 15. UX-поведение

- **Loading**: Skeleton при первой загрузке таблиц/карточек, Spinner — на действиях.
- **Empty States**: для пустых таблиц (Orders/Products) — UI как в Figma.
- **Hover / Active / Focus**: строго по Figma.
- **Transitions**: `transition-all duration-200`.
- **Framer Motion**: модалки, drawer, появление списков.
- **Toasts**: success (зелёный), error (красный), warning (жёлтый), info (синий).
- **Confirmation Dialog** при удалении («Are you sure?»).
- **Optimistic UI** для лайковых действий (где безопасно).

---

## 16. Формы и валидация

- **React Hook Form** для управления.
- **Zod** для схем.
- **@hookform/resolvers/zod** для интеграции.

**Список форм:**
- Login.
- Forgot Password / Reset Password.
- Product (Add / Edit).
- Category (Add / Edit).
- SubCategory (Add / Edit).
- Brand (Add / Edit).
- Color (Add / Edit).
- Banner (Slider / Main banner).
- User Profile (Edit).

**Правила:**
- Inline-ошибки под полями.
- Кнопка `Submit` disabled при невалидной форме.
- Reset формы после успешного submit.
- Toast на success/error.

---

## 17. Environment variables

```
# .env.example
VITE_API_URL=https://store-api.softclub.tj
VITE_IMAGE_URL=https://store-api.softclub.tj/images
VITE_APP_NAME=FastCart Admin
```

Файлы: `.env.development`, `.env.production`. `.env` в `.gitignore`.

---

## 18. Error Handling

### 18.1. ErrorBoundary

`components/common/ErrorBoundary.tsx` оборачивает приложение. При React-ошибке показывает кастомную страницу с кнопкой «Reload».

### 18.2. API errors

| Код | Действие |
|---|---|
| 400 | Toast с текстом из `errors[0]` |
| 401 | Logout + редирект на `/login` |
| 403 | Toast «Доступ запрещён» |
| 404 | Toast или редирект на `NotFound` |
| 500 | Toast «Ошибка сервера. Попробуйте позже» |
| Network error | Toast «Нет подключения» |

---

## 19. TypeScript

- `strict: true` в `tsconfig.json`.
- `noImplicitAny: true`, `strictNullChecks: true`.
- Запрет `any` (использовать `unknown` или конкретный тип).
- Все ответы API типизированы (`ApiResponse<T>`, `PagedResponse<T>`).
- `enum` для статусов:
  ```ts
  enum OrderStatus { Ready = 'Ready', Shipped = 'Shipped', Received = 'Received' }
  enum PaymentStatus { Paid = 'Paid', Pending = 'Pending' }
  enum UserRole { Admin = 'Admin', User = 'User' }
  ```

---

## 20. Этапы разработки

| Этап | Задачи | Срок |
|---|---|---|
| 1. Подготовка | Setup Vite/TS/Tailwind/shadcn, alias, ESLint, Prettier, env | 1 день |
| 2. Архитектура | Структура папок, Redux store, Axios, Router | 1 день |
| 3. Auth | Login, Forgot/Reset Password, AuthProvider, ProtectedRoute | 2 дня |
| 4. Layout | DashboardLayout, AuthLayout, Header, Sidebar, MobileMenu | 2 дня |
| 5. UI Kit | Базовые компоненты (Button, Input, Modal, Table, Badge, …) | 3 дня |
| 6. Dashboard | Stat-карточки, Recharts, таблицы | 2 дня |
| 7. Products List | Таблица, поиск, фильтры, пагинация, empty state | 2 дня |
| 8. Product Form | Add/Edit, Rich Text, загрузка изображений, опции | 3 дня |
| 9. Categories | Grid + модалка CRUD | 2 дня |
| 10. SubCategories | CRUD | 1 день |
| 11. Brands | List + add form, CRUD | 1 день |
| 12. Colors | CRUD (модалка из формы товара) | 1 день |
| 13. Orders | List, статусы, empty state, details | 2 дня |
| 14. Banners | Sliders + Main banner upload | 2 дня |
| 15. Users | List, роли, CRUD | 2 дня |
| 16. i18n + Theme | Переводы EN/RU/TJ, Light/Dark | 1 день |
| 17. Responsive | Прогон по брейкпоинтам | 2 дня |
| 18. QA / Polish | Анимации, hover, баг-фиксы, Lighthouse | 2 дня |
| **Итого** | | **~30 дней** |

---

## 21. Критерии приёмки

- [ ] Pixel-perfect соответствие Figma на Desktop (1440px).
- [ ] Все экраны реализованы и работают.
- [ ] Все доступные API из Swagger подключены через Redux + AsyncThunk.
- [ ] JWT-авторизация работает, 401 → logout + redirect.
- [ ] Темы Light/Dark переключаются и сохраняются.
- [ ] Языки EN/RU/TJ переключаются и сохраняются.
- [ ] Все формы валидируются через Zod, ошибки inline.
- [ ] Адаптивность на 320px, 768px, 1024px, 1440px.
- [ ] TypeScript strict, нет `any`.
- [ ] ESLint / Prettier — без ошибок.
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 90.
- [ ] ErrorBoundary ловит React-ошибки.
- [ ] Loading / Skeleton показаны везде, где есть API-вызов.
- [ ] Toast-уведомления на success/error.
- [ ] Lazy loading всех страниц.
- [ ] Все тексты в переводах (нет хардкода).
- [ ] `.env` не закоммичен, есть `.env.example`.
- [ ] README с инструкцией по запуску.

---

## 22. Открытые вопросы к бэкенду

Эндпоинтов, которых нет в текущем Swagger, но они необходимы для полного функционала:

1. **Orders** — целиком отсутствует раздел:
   - `GET /Order/get-orders` (с фильтрами, пагинацией).
   - `GET /Order/get-order-by-id`.
   - `POST /Order/add-order`.
   - `PUT /Order/update-order-status`.
   - `DELETE /Order/delete-order`.

2. **Banners** — отсутствует раздел:
   - `GET /Banner/sliders`, `POST/PUT/DELETE`.
   - `GET /Banner/main-banner`, `POST/PUT/DELETE`.

3. **Dashboard analytics** — нет:
   - `GET /Dashboard/stats` (sales, cost, profit).
   - `GET /Dashboard/sales-revenue` (по месяцам).
   - `GET /Dashboard/top-selling-products`.
   - `GET /Dashboard/recent-transactions`.

4. **Forgot / Reset Password** — отсутствуют:
   - `POST /Account/forgot-password`.
   - `POST /Account/reset-password`.

5. **Tags** на форме товара — нужно ли отдельное API `/Tag` или поле в Product?

6. **Notifications** (бейдж в Header) — нужен `/Notification`.

7. **CORS** — текущий API возвращает `access-control-allow-origin: https://store-api.softclub.tj`. Для dev (localhost) нужно либо `*`, либо явные origins.

---

## 23. Deliverables

1. Git-репозиторий с исходным кодом.
2. `README.md` с инструкцией по установке и запуску.
3. `.env.example`.
4. Production-сборка (`npm run build`).
5. Документация по архитектуре (этот документ).
6. Карта эндпоинт ↔ страница в виде таблицы.

---

**Конец документа.**
