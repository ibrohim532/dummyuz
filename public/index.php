<?php

declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));

// Autoload
require BASE_PATH . '/vendor/autoload.php';

// Load .env
if (file_exists(BASE_PATH . '/.env')) {
    $dotenv = Dotenv\Dotenv::createImmutable(BASE_PATH);
    $dotenv->safeLoad();
}

// Session
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.use_strict_mode', '1');
    session_start();
}

// CORS headers for API routes
if (isset($_SERVER['REQUEST_URI']) && (
    str_starts_with($_SERVER['REQUEST_URI'], '/api/') ||
    str_starts_with($_SERVER['REQUEST_URI'], '/p/')
)) {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, X-API-Key, Authorization');
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    header('Content-Type: application/json; charset=utf-8');
}

// Router
$router = new Bramus\Router\Router();
$router->setBasePath('/');

// Load routes
require BASE_PATH . '/app/Routes/api.php';
require BASE_PATH . '/app/Routes/web.php';

// 404
$router->set404(function () {
    $uri = $_SERVER['REQUEST_URI'] ?? '/';
    if (str_starts_with($uri, '/api/') || str_starts_with($uri, '/p/')) {
        json_response(['error' => 'Route not found'], 404);
    }
    http_response_code(404);
    view('layouts/app', ['page' => '404', 'title' => '404 — dummy.uz']);
});

$router->run();
