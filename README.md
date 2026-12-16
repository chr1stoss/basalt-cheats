# Basalt Cheats (education version)

Многостраничная витрина магазина приватных читов: **PHP + MySQL**, RU/EN, покупка по цепочке **игры → модули → планы → checkout**.

**Stack:** PHP 8.x (XAMPP / Apache), MariaDB/MySQL, vanilla JS (точечно), CSS.

**Мобильные устройства:** витрина и практики под `site/` редиректят на [`site/mobile-blocked.php`](site/mobile-blocked.php). Для локальной проверки с эмуляцией телефона в DevTools: `?desktop=1` (cookie на 24 ч).

**DevTools:** client-side guard в [`site/assets/js/devtools-guard.js`](site/assets/js/devtools-guard.js) (горячие клавиши, ПКМ, overlay при открытой панели). Полная блокировка в браузере невозможна при отключенном JS.

---

## Quick start (XAMPP)

1. DocumentRoot или alias на [`site/`](site/) (типичный URL: `http://localhost/new-age/official/site/`).
2. Импорт SQL (phpMyAdmin или CLI):
   - **Все сразу:** [`site/database/FULL.sql`](site/database/FULL.sql) — `basalt_cheats` + практики (рекомендуется)
   - **Поштучно:** [`basalt_cheats.sql`](site/database/basalt_cheats.sql), [`practice10.sql`](site/database/practice10.sql), [`db_sweetty.sql`](site/education/practices-disc-legacy/practice10-sweetty/dump/db_sweetty.sql), [`practice13.sql`](site/education/practices-disc-legacy/practice13-music/dump/practice13.sql)
3. Настройки подключения: [`site/config/database.php`](site/config/database.php) и при необходимости `DB_*` в окружении.
4. Base path для подпапки Apache: [`site/config/site.yaml`](site/config/site.yaml) → `web_base`.

### Базы данных

| БД | Назначение | Config |
|----|------------|--------|
| `basalt_cheats` | Каталог, заказы, контент | `database.php` |
| `db_sweetty` | iframe Sweetty 7.9 / 7.10 (DISC legacy) | `database_sweetty.php` |
| `basalt_practice13` | Музыкальный каталог ПР-13 (DISC legacy) | `database_practice13.php` |
| `wp_lab` | Отдельная установка WordPress для практик WP1–WP5 | `wp-config.php` (вне репо) |

### Практики (меню «⋯»)

- Ранние практики `site/`, `site/components/`, `site/config/`, `site/database/` и др

|Discipline|Practice number|Short name|Path|
|---|---|---|---|
|DISC (legacy)|ПР-8|iframe|`site/education/practices-disc-legacy/practice8-iframe/site/*`|
|DISC (legacy)|ПР-10|sweetty|`site/education/practices-disc-legacy/practice10-sweetty/site/*`|
|DISC (legacy)|ПР-11|victory day|`site/education/practices-disc-legacy/practice11-victory/site/*`|
|DISC (legacy)|ПР-12|async|`site/education/practices-disc-legacy/practice12-async/site/*`|
|DISC (legacy)|ПР-13|music|`site/education/practices-disc-legacy/practice13-music/site/*`|
|DISC|ПР-14|requests (GET, POST, PUT, DELETE, PATCH)|`site/education/practices-disc/practices-express/practice14-requests/site/*`|
|DISC|ПР-15|auth|`site/education/practices-disc/practices-express/practice15-auth/site/*`|
|DISC|ПР-16|rbac|`site/education/practices-disc/practices-express/practice16-rbac/site/*`|
|DISC|ПР-17|portfolio|`site/education/practices-disc/practices-none-sort/practice17-portfolio/site/*`|
|DISC|ПР-18|DOM gateways|`site/education/practices-disc/practices-express/practice18-gateways/site/*`|
|DISC|ПР-19|checkouts|`site/education/practices-disc/practices-javascript/practice19-checkouts/site/*`|
|DISC|ПР-20|random|`site/education/practices-disc/practices-javascript/practice20-random/site/*`|
|DISC|ПР-21|news|`site/education/practices-disc/practices-javascript/practice21-news/site/*`|
|DISC|ПР-22|user profile|`site/education/practices-disc/practices-javascript/practice22-user-profile/site/*`|
|DISC|ПР-23|user localStorage|`site/education/practices-disc/practices-javascript/practice23-local-storage/site/*`|
|DISC|ПР-24|localStorage filter|`site/education/practices-disc/practices-javascript/practice24-localstorage-filter/site/*`|
|INTERFACES (WP)|WP-1|beginning|`site/education/practices-interfaces/practices-wordpress/practice-wp1.php`|
|INTERFACES (WP)|WP-2|landing|`site/education/practices-interfaces/practices-wordpress/practice-wp2.php`|
|INTERFACES (WP)|WP-3|woocommerce|`site/education/practices-interfaces/practices-wordpress/practice-wp3.php`|
|INTERFACES (WP)|WP-4|checkout|`site/education/practices-interfaces/practices-wordpress/practice-wp4.php`|
|INTERFACES (WP)|WP-5|bbpress|`site/education/practices-interfaces/practices-wordpress/practice-wp5.php`|
|INTERFACES (layout)|ПР-6|landing|`site/education/practices-interfaces/practices-layout/practice6-landing/site/*`|
|INTERFACES (layout)|ПР-7|landing layout|`site/education/practices-interfaces/practices-layout/practice7-landing-layout/site/*`|
|INTERFACES (layout)|ПР-8|positivus landing|`site/education/practices-interfaces/practices-layout/practice8-landing-positivus/site/*`|
|INTERFACES (layout)|ПР-9|catalog|`site/education/practices-interfaces/practices-layout/practice9-catalog/site/*`|
|INTERFACES (layout)|ПР-10|native shop|`site/education/practices-interfaces/practices-layout/practice10-native-shop/site/*`|
|INTERFACES (Node.js)|ПР-11|Vue 3 counter|`site/education/practices-interfaces/practices-node/practice11-vue3-counter/site/*`|
|INTERFACES (Node.js)|ПР-12|Vue 3 ToDo|`site/education/practices-interfaces/practices-node/practice12-vue3-todo/site/*`|
|INTERFACES (Node.js)|ПР-13|Vue 3 store|`site/education/practices-interfaces/practices-node/practice13-vue3-store/site/*`|

```text
Со средой Basalt Cheats решения практик совместимы благодаря файлам-коннекторам:
Они находятся внутри директорий решений на уровне с директорией site/ и называются practice-connector.php
Функционируют следующим образом:

  1. Подключаются к site/bootstrap.php для получения настроек адаптации, стилей и выполнения доп. скриптов среды (site/inc/mobile-guard.php и site/assets/js/devtools-guard.js)
  2. Подключаются к site/components/header.php и /footer.php для создания навигационной панели из header.php и футера из footer.php
  3. Создают на уже готовой трафаретной странице frame-блок, в который через asset(); передется site/index.php (или .html) самого решения практики
  4. Прогрузка frame с решением

Примечание 1: Это работает со всеми группами решений, включая Node.js / Vue 3 и Wordpress. Для Node.js / Vue 3 Vite-сервер нужно запускать отдельно на порту, указанном в коннекторе.
Примечание 2: Коннектор не сделан только для legacy 8 практики и более ранних которые являются частью среды Basalt Cheats (например работа с БД из legacy 10 db была встроена в основу через ключевые файлы: site/index.html, site/connect.php и site/config/database.php)
Примечание 3: WordPress для WP1–WP5 разворачивается отдельно: `c:\xampp\htdocs\wp-lab\`, БД `wp_lab` (создать вручную), дочерняя тема `my-child-theme`.
```

```text
WordPress для WP1–WP5 разворачивается отдельно: `c:\xampp\htdocs\wp-lab\`,
БД `wp_lab` (создать вручную), дочерняя тема `my-child-theme`,
Установить плагины для wordpress:
 1. akismet
 2. google-listings-and-ads
 3. klaviyo
 4. bbpress
 5. woocommerce
 6. woocommerce-paypal-payments
 7. woocommerce-pdf-invoices-packing-slips
 8. pinterest-for-woocommerce
 9. reddit-for-woocommerce
```

---

## Docker

Из корня `basalt-cheats/`:

```bash
docker compose up -d --build
make import-sql
```

---

## WordPress-практики (WP1–WP5)

Практики WP1–WP5 требуют **отдельной установки WordPress** вне репозитория.
Обертки `site/education/practices-interfaces/practices-wordpress/practice-wp{1..5}.php` используют iframe на локальный WP.

В директории basalt-cheats/wp-lab/ для ознакомления оставил только две директории:

| Директория | Значение |
|------------|----------|
| `basalt-cheats\wp-lab\wp-content\plugins\` | Оставил три директории основных плагинов (самих плагинов нет, только их названия и readme.txt для уменьшения объема проекта репозитория GitHub – для выполнения практических работ WP1-WP5 |
| `basalt-cheats\wp-lab\wp-content\themes\` | Оставил `...\my-child-theme\` (`functions.php`, `style.css`), необходимую для выполнения практических работ |

### 1. Создайте БД

В phpMyAdmin или через MySQL CLI:

```sql
CREATE DATABASE wp_lab CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Установите WordPress

* Скачать: https://ru.wordpress.org/download/
* Распаковать в c:\xampp\htdocs\wp-lab\
* Открыть http://localhost/wp-lab/, пройти мастер установки:
    * БД: wp_lab
    * Пользователь MySQL: root (пароль пустой — дефолт XAMPP)
    * Префикс таблиц: wp_
* Настройки → Постоянные ссылки → выбрать «Название записи» (/%postname%/).

### 3. Плагины

Активировать по порядку:
| Практика | Плагин |
|----------|--------|
| WP3, WP4 | WooCommerce |
| WP4 | PDF Invoices & Packing Slips for WooCommerce |
| WP5 | bbPress |

### 4. Дочерняя тема

Скопировать `my-child-theme/` из репозитория в
`wp-lab/wp-content/themes/my-child-theme/` и активировать в
**Внешний вид → Темы**.

### 5. Открыть обертки

- `http://localhost/site/practice-wp1.php` — WordPress Basics
- `http://localhost/site/practice-wp2.php` — Landing Page
- `http://localhost/site/practice-wp3.php` — WooCommerce
- `http://localhost/site/practice-wp4.php` — Checkout
- `http://localhost/site/practice-wp5.php` — bbPress

---

### Новые практики (ПР-24 и ПР-13)

- ПР-24 (DISC): откройте `site/education/practices-disc/practices-javascript/practice24-localstorage-filter/site/index.html` или коннектор в меню практик. Это статический сайт; `target.html` читает записи из `localStorage`.
- ПР-13 (INTERFACES): в `site/education/practices-interfaces/practices-node/practice13-vue3-store/site/` выполните `npm install` и `npm run dev`. Vite использует порт `5175`, на который ссылается `practice-connector.php`.

## Commands

```bash
make lint
```

`php -l` для всех `site/**/*.php`.

---

## Project layout

```text
basalt-cheats/
├── site/
│   ├── assets/
│   ├── components/
│   ├── actions/
│   ├── config/
│   ├── database/
│   └── education/
│       ├── practices-disc/                             # РКИС (3 курс)
│       │   ├── practices-express/
│       │   │   ├── practice14-requests/
│       │   │   ├── practice15-auth/
│       │   │   ├── practice16-rbac/
│       │   │   └── practice18-gateways/
│       │   ├── practices-none-sort/
│       │   │   └── practice17-portfolio/
│       │   └── practices-javascript/
│       │       ├── practice19-checkouts/
│       │       ├── practice20-random/
│       │       ├── practice21-news/
│       │       ├── practice22-user-profile/
│       │       ├── practice23-local-storage/
│       │       └── practice24-localstorage-filter/
│       ├── practices-disc-legacy/                      # РКИС (2 курс; legacy)
│       │   ├── practice8-iframe/
│       │   ├── practice10-sweetty/
│       │   │   ├── part-1/
│       │   │   └── part-2/
│       │   ├── practice11-victory/
│       │   │   ├── part-1/
│       │   │   └── part-2/
│       │   ├── practice12-async/
│       │   └── practice13-music/
│       └── practices-interfaces/                       # ПиРИП (3 курс)
│           ├── practices-layout/
│           │   ├── practice6-landing/
│           │   │   ├── part-1/
│           │   │   └── part-2/
│           │   ├── practice7-landing-layout/
│           │   ├── practice8-landing-positivus/
│           │   ├── practice9-catalog/
│           │   └── practice10-native-shop/
│           ├── practices-wordpress/                    # WordPress 1–5
│           └── practices-node/                         # Node.js / Vue 3
│               ├── practice11-vue3-counter/
│               ├── practice12-vue3-todo/
│               └── practice13-vue3-store/
├── wp_lab/
│   └── wp-content/
│       └── themes/
│           └── my-child-theme/
│               ├── functions.php
│               └── style.css
├── .dockerignore
├── .env.example
├── .gitignore
├── .pre-commit-config.yaml
├── docker-compose.override.example.yaml
├── docker-compose.yml
├── Dockerfile
├── LICENSE
├── Makefile
├── package-lock.json
├── CHANGELOG.md
├── DEVELOPMENT.md
├── IMAGES.md
└── README.md
```

---

## Documentation

- [`IMAGES.md`](IMAGES.md) — пути к изображениям
- [`DEVELOPMENT.md`](DEVELOPMENT.md), [`CHANGELOG.md`](CHANGELOG.md)

---

## License

PolyForm Noncommercial License 1.0.0 — см. `LICENSE`
