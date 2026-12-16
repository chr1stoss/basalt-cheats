<?php

declare(strict_types=1);

require dirname(__DIR__, 4) . '/bootstrap.php';

$isEn = current_lang() === 'en';
$pageTitle = $isEn ? 'Practice 13 — Vue 3 Store' : 'Практика 13 — Интернет-магазин на Vue 3';
require COMPONENTS_PATH . '/header.php';

$breadcrumbs = [
    ['label' => $pageTitle, 'href' => null],
];

// Запустите Vite отдельно от Apache: npm install && npm run dev в папке site/.
// Порт закреплён в vite.config.js и должен быть свободен.
$src = 'http://localhost:5175';
?>
<div class="container">
    <?php require COMPONENTS_PATH . '/breadcrumbs.php'; ?>
    <header class="ws-page-hero">
        <p class="ws-hero-badge">PR-13</p>
        <h1 class="ws-page-title"><?= h($pageTitle) ?></h1>
        <p class="ws-page-lead">
            <?= h($isEn
                ? 'Vue 3 + Vite: searchable product catalog, category filters, sorting, reactive shopping cart and localStorage persistence.'
                : 'Vue 3 + Vite: каталог товаров с поиском, фильтрацией и сортировкой, реактивная корзина и сохранение данных в localStorage.') ?>
        </p>
        <div class="ws-divider" aria-hidden="true"><span>◇</span></div>
    </header>
    <p class="muted" style="max-width:760px;margin:0 auto 14px;text-align:center;font-size:12px;">
        <?= $isEn
            ? 'The Vite development server runs separately from PHP/XAMPP. In the practice site folder run:'
            : 'Vite запускается отдельно от PHP/XAMPP. В папке site/ практики выполните:' ?>
        <code>npm install &amp;&amp; npm run dev</code> · <code>http://localhost:5175</code>
    </p>
    <div class="console-frame" style="height: 82vh;">
        <iframe title="practice13-vue3-store" src="<?= h($src) ?>" style="width:100%;height:100%;border:0;background:#f3f4ef;"></iframe>
    </div>
</div>
<?php require COMPONENTS_PATH . '/footer.php'; ?>
