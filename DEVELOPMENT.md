# Ход разработки

## Структура репозитория

- В **`site/`** — исполняемый PHP-проект (DocumentRoot).
- В **корне** — Docker, Makefile, CI, markdown-доки, `deploy/`.

## Визуал

- Основное: `min-h-screen`, плавающие орбы, фиксированная шапка с pill-навигацией, hero в две колонки.
- Палитра **монохром** (ч/б, серые уровни), без цветного неона; акцент — белый/светло-серый и тени.
- Анимации: `animations.css` (fade-in-up, float-orb), длительные `transition` на карточках и кнопках, выраженный `:hover` (подъем, тень, border).

## Данные и оплата

- Магазин: `games` → `cheats` → `key_plans`; оплата только на `checkout.php` с валидной тройкой в query.
- `payment_requests` хранит `game_id`, `cheat_id`, `key_plan_id` плюс контакты и QR payload.
- Карта и «не скам» — только на **`faq.php`** в раскрывающемся `<details>` «Скам?»; реквизиты из `site/config/site.yaml`.

## Вспомогательное

- `fix_db_hrefs()` в `bootstrap.php` — подмена `href="games.php"` и т.п. на пути с учетом `web_base` при выводе главной из БД.

## Практики WordPress (WP1–WP5)

В отличие от DISC-практик и Interfaces (laying out), где решение живет внутри `site/`, WordPress-практики
разворачиваются **отдельной установкой** вне репозитория.

### Архитектура

- WordPress: `c:\xampp\htdocs\wp-lab\` (свой DocumentRoot, свой `wp-config.php`).
- БД: `wp_lab` — **не входит** в `site/database/FULL.sql`, создается вручную.
- Дочерняя тема: `wp-content/themes/my-child-theme/` — в ней `style.css` и
  `functions.php` со всеми хуками WooCommerce и bbPress.
- Обертки в проекте: `site/education/practices-interfaces/practices-wordpress/practice-wp1.php` … `practice-wp5.php` —
  те же табы-панели, что в `.../practices-disc/practices-express/practiceN-<practice_name>/practice-connector.php` (`btn btn-primary` / `btn btn-ghost`,
  `role="tab"`, `data-wp-panel` / `data-wp-src`), но iframe ведет на
  `http://localhost/wp-lab/`.

### Почему не внутри `site/`

WordPress и PHP-оболочка Basalt сосуществуют на одном Apache, но в разных
папках, чтобы:
1. Не смешивать CMS-роутинг (`/wp-admin/`, `/shop/`, `/forums/`) с классическими
   скриптами `site/*.php`.
2. Не тянуть WordPress-зависимости (wp-core, WooCommerce, bbPress) в репозиторий.
3. Сохранить совместимость с Docker Compose — образ остается PHP-минимальным.

### Локализация

Ключи в `site/lang/ru.php` и `site/lang/en.php`

## Практики и режим запуска

Решения практик находятся в `site/education/` и разделены по дисциплинам и подгруппам:

- `practices-disc/` — DISC (3 курс): Express, портфолио и JavaScript.
- `practices-disc-legacy/` — архивные решения DISC (2 курс); их нумерация и содержимое не смешиваются с текущими практиками.
- `practices-interfaces/` — INTERFACES (3 курс): Layout, WordPress и Node.js / Vue 3.

Каждая автономная практика с коннектором хранит `practice-connector.php` рядом с `site/`. Коннектор подключает решение в оболочку Basalt Cheats. Большинство статических HTML/CSS/JS-решений также можно открыть напрямую из своей папки `site/`.

### Новые и переработанные решения

- **DISC ПР-24 — localStorage filter:** статическая JavaScript-практика. `index.html` фильтрует исходный массив заказов, исключая заказ `2341/4`, и сохраняет результат под ключом `practice24-orders`. `target.html` читает сохранённые данные. Для гарантированной работы хранилища открывайте обе страницы через один origin (например, один локальный Apache/XAMPP).
- **INTERFACES ПР-13 — Vue 3 Store:** Vite-приложение в `site/education/practices-interfaces/practices-node/practice13-vue3-store/site/`. Запуск из этой папки: `npm install`, затем `npm run dev`. Сервер доступен по адресу `http://localhost:5175`; порт закреплён в `vite.config.js` (`strictPort: true`), и на него указывает PHP-коннектор. Production-сборка: `npm run build`; локальный просмотр сборки: `npm run preview` (порт `6175`).
- **INTERFACES ПР-7 — Landing Layout:** визуал лендинга переработан по Figma-референсам (MOTTO). Изображения проекта хранятся локально в `site/assets/img/`, поэтому страница не зависит от внешнего фотохостинга.

### Отдельные Node.js / Vue 3-серверы

Node.js-практики запускаются отдельно от Apache/PHP. Коннекторы открывают соответствующие Vite-серверы в iframe; перед открытием коннектора нужный сервер должен быть запущен. Для новых/существующих практик используйте порт, указанный в соответствующем `practice-connector.php` и `vite.config.js`:

- ПР-11 — `http://localhost:5174`.
- ПР-12 — `http://localhost:5173`.
- ПР-13 — `http://localhost:5175`.

Не запускайте одновременно разные практики на одном порту. При изменении порта синхронно обновляйте Vite-конфигурацию и URL в коннекторе.

### Локализация expanded-навигации

Подписи ссылок практик из `expanded-nav-panel` берутся из `site/lang/ru.php` и `site/lang/en.php`. При добавлении ссылки обновляйте оба языковых файла и соответствующий пункт в `site/components/header.php`; ключ локализации должен совпадать в RU и EN.
