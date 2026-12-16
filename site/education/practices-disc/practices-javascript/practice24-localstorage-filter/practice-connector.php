<?php

declare(strict_types=1);

require dirname(__DIR__, 4) . '/bootstrap.php';

$isEn = current_lang() === 'en';
$pageTitle = $isEn ? 'Practice 24 — localStorage order filter' : 'Практика 24 — localStorage и фильтрация заказов';
require COMPONENTS_PATH . '/header.php';

$breadcrumbs = [
    ['label' => $pageTitle, 'href' => null],
];

$src = asset('education/practices-disc/practices-javascript/practice24-localstorage-filter/site/index.html');
?>
<div class="container">
    <?php require COMPONENTS_PATH . '/breadcrumbs.php'; ?>
    <header class="ws-page-hero">
        <p class="ws-hero-badge">PR-24</p>
        <h1 class="ws-page-title"><?= h($pageTitle) ?></h1>
        <p class="ws-page-lead">
            <?= h($isEn
                ? 'JavaScript: filter an array of order objects, save the result to localStorage and read it on a separate page.'
                : 'JavaScript: фильтрация массива объектов заказов, сохранение в localStorage и извлечение данных на отдельной странице.') ?>
        </p>
        <div class="ws-divider" aria-hidden="true"><span>◇</span></div>
    </header>
    <div class="console-frame" style="height: 80vh;">
        <iframe title="practice24-localstorage-filter" src="<?= h($src) ?>" style="width:100%;height:100%;border:0;background:#f4f6f9;"></iframe>
    </div>
    <p class="muted" style="max-width:760px;margin:12px auto 0;text-align:center;font-size:12px;">
        <?= $isEn ? 'The saved orders are opened on the target.html page inside the practice.' : 'Сохранённые заказы открываются на странице target.html внутри практики.' ?>
    </p>
</div>
<?php require COMPONENTS_PATH . '/footer.php'; ?>
