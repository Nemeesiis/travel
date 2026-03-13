<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мой блог</title>
    <link rel="stylesheet" href="/assets/css/style.css?v=<?= time() ?>">
</head>
<body>
<header>
    <div class="container">
        <a href="/index.php" class="logo">Блог</a>
        <button class="menu-toggle" id="menuToggle">☰</button>
        <nav class="nav-menu" id="navMenu">
            <a href="/index.php">Главная</a>
            <?php if (isset($_SESSION['user_id'])): ?>
                <a href="/logout.php">Выйти (<?= htmlspecialchars($_SESSION['username']) ?>)</a>
                <?php if ($_SESSION['user_role'] === 'admin'): ?>
                    <a href="/admin/">Админка</a>
                <?php endif; ?>
            <?php else: ?>
                <a href="/login.php">Вход</a>
                <a href="/register.php">Регистрация</a>
            <?php endif; ?>
        </nav>
    </div>
</header>
<main>