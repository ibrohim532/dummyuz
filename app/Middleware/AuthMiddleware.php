<?php

namespace App\Middleware;

class AuthMiddleware
{
    public static function handle(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        if (empty($_SESSION['user'])) {
            json_response(['success' => false, 'message' => 'Unauthorized', 'redirect' => '/login'], 401);
        }
    }

    public static function guest(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        if (!empty($_SESSION['user'])) {
            json_response(['success' => false, 'message' => 'Already authenticated', 'redirect' => '/dashboard'], 302);
        }
    }

    public static function apiKey(): ?array
    {
        $key = $_SERVER['HTTP_X_API_KEY'] ?? $_GET['api_key'] ?? null;
        if (!$key) return null;
        $project = \App\Core\Database::fetchOne(
            "SELECT p.*, u.plan_id, u.plan_expires_at FROM projects p JOIN users u ON p.user_id=u.id WHERE p.api_key=? AND p.is_active=1",
            [$key]
        );
        return $project ?: null;
    }
}
