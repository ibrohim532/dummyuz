<?php

use Bramus\Router\Router;

$router->get('/', function () {
    view('layouts/app', ['page' => 'home', 'title' => 'dummy.uz — Mock API Platform']);
});

$router->get('/login', function () {
    view('layouts/app', ['page' => 'login', 'title' => 'Kirish — dummy.uz']);
});

$router->get('/register', function () {
    view('layouts/app', ['page' => 'register', 'title' => 'Ro\'yxatdan o\'tish — dummy.uz']);
});

$router->get('/forgot-password', function () {
    view('layouts/app', ['page' => 'forgot', 'title' => 'Parolni tiklash — dummy.uz']);
});

$router->get('/reset-password', function () {
    view('layouts/app', ['page' => 'reset', 'title' => 'Yangi parol — dummy.uz']);
});

$router->get('/pricing', function () {
    view('layouts/app', ['page' => 'pricing', 'title' => 'Narxlar — dummy.uz']);
});

$router->get('/docs', function () {
    view('layouts/app', ['page' => 'docs', 'title' => 'API Docs — dummy.uz']);
});

$router->get('/dashboard', function () {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['user'])) {
        header('Location: /login');
        exit;
    }
    view('layouts/app', ['page' => 'dashboard', 'title' => 'Dashboard — dummy.uz']);
});

$router->get('/dashboard/projects', function () {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['user'])) { header('Location: /login'); exit; }
    view('layouts/app', ['page' => 'dashboard', 'title' => 'Loyihalar — dummy.uz']);
});

$router->get('/dashboard/billing', function () {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['user'])) { header('Location: /login'); exit; }
    view('layouts/app', ['page' => 'dashboard', 'title' => 'To\'lov — dummy.uz']);
});

$router->get('/dashboard/settings', function () {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['user'])) { header('Location: /login'); exit; }
    view('layouts/app', ['page' => 'dashboard', 'title' => 'Sozlamalar — dummy.uz']);
});
