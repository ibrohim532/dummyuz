<?php

use App\Core\Database;
use App\Core\View;

if (!function_exists('db')) {
    /**
     * Get PDO database instance
     */
    function db(): PDO
    {
        return Database::getInstance();
    }
}

if (!function_exists('view')) {
    /**
     * Render a view file
     */
    function view(string $template, array $data = [], bool $return = false): ?string
    {
        return View::render($template, $data, $return);
    }
}

if (!function_exists('env')) {
    function env(string $key, $default = null)
    {
        return $_ENV[$key] ?? $default;
    }
}

if (!function_exists('base_path')) {
    function base_path(string $path = ''): string
    {
        return rtrim(dirname(__DIR__, 1), '/') . ($path ? '/' . ltrim($path, '/') : '');
    }
}

if (!function_exists('public_path')) {
    function public_path(string $path = ''): string
    {
        return base_path('public') . ($path ? '/' . ltrim($path, '/') : '');
    }
}

if (!function_exists('asset')) {
    function asset(string $path): string
    {
        return rtrim(env('APP_URL', ''), '/') . '/assets/' . ltrim($path, '/');
    }
}

if (!function_exists('redirect')) {
    function redirect(string $url): void
    {
        header('Location: ' . $url);
        exit;
    }
}

if (!function_exists('json_response')) {
    function json_response(array $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }
}

if (!function_exists('auth')) {
    function auth(): ?array
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        return $_SESSION['user'] ?? null;
    }
}

if (!function_exists('is_auth')) {
    function is_auth(): bool
    {
        return auth() !== null;
    }
}

if (!function_exists('csrf_token')) {
    function csrf_token(): string
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }
}

if (!function_exists('generate_api_key')) {
    function generate_api_key(): string
    {
        return 'dmy_' . bin2hex(random_bytes(20));
    }
}

if (!function_exists('format_price')) {
    function format_price(float $amount): string
    {
        return number_format($amount, 0, '.', ' ') . ' so\'m';
    }
}

if (!function_exists('time_ago')) {
    function time_ago(string $datetime): string
    {
        $now = new DateTime();
        $ago = new DateTime($datetime);
        $diff = $now->diff($ago);

        if ($diff->y > 0) return $diff->y . ' yil oldin';
        if ($diff->m > 0) return $diff->m . ' oy oldin';
        if ($diff->d > 0) return $diff->d . ' kun oldin';
        if ($diff->h > 0) return $diff->h . ' soat oldin';
        if ($diff->i > 0) return $diff->i . ' daqiqa oldin';
        return 'Hozirgina';
    }
}

if (!function_exists('sanitize')) {
    function sanitize(string $input): string
    {
        return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('slug')) {
    function slug(string $text): string
    {
        $text = strtolower(trim($text));
        $text = preg_replace('/[^a-z0-9\s-]/', '', $text);
        $text = preg_replace('/[\s-]+/', '-', $text);
        return trim($text, '-');
    }
}

if (!function_exists('abort')) {
    function abort(int $code = 404, string $message = 'Not Found'): void
    {
        http_response_code($code);
        json_response(['success' => false, 'message' => $message], $code);
    }
}
