<?php

namespace App\Controllers;

use App\Models\User;

class AuthController
{
    public function register(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $action = $body['action'] ?? '';

        if ($action !== 'register') {
            json_response(['success' => false, 'message' => 'Invalid action'], 400);
        }

        $name     = trim($body['name'] ?? '');
        $email    = strtolower(trim($body['email'] ?? ''));
        $password = $body['password'] ?? '';
        $confirm  = $body['password_confirm'] ?? '';

        if (!$name || !$email || !$password) {
            json_response(['success' => false, 'message' => 'Barcha maydonlarni to\'ldiring'], 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_response(['success' => false, 'message' => 'Email noto\'g\'ri formatda'], 422);
        }
        if (strlen($password) < 6) {
            json_response(['success' => false, 'message' => 'Parol kamida 6 ta belgi bo\'lishi kerak'], 422);
        }
        if ($password !== $confirm) {
            json_response(['success' => false, 'message' => 'Parollar mos kelmadi'], 422);
        }
        if (User::findByEmail($email)) {
            json_response(['success' => false, 'message' => 'Bu email allaqachon ro\'yxatdan o\'tgan'], 409);
        }

        $id = User::create(['name' => $name, 'email' => $email, 'password' => $password, 'balance' => 0]);

        if (session_status() === PHP_SESSION_NONE) session_start();
        $user = User::find($id);
        $_SESSION['user'] = $user;

        json_response(['success' => true, 'message' => 'Ro\'yxatdan o\'tish muvaffaqiyatli!', 'redirect' => '/dashboard']);
    }

    public function login(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $action = $body['action'] ?? '';

        if ($action !== 'login') {
            json_response(['success' => false, 'message' => 'Invalid action'], 400);
        }

        $email    = strtolower(trim($body['email'] ?? ''));
        $password = $body['password'] ?? '';

        if (!$email || !$password) {
            json_response(['success' => false, 'message' => 'Email va parolni kiriting'], 422);
        }

        $user = User::findByEmail($email);
        if (!$user || !password_verify($password, $user['password'])) {
            json_response(['success' => false, 'message' => 'Email yoki parol noto\'g\'ri'], 401);
        }

        if (session_status() === PHP_SESSION_NONE) session_start();
        $_SESSION['user'] = $user;

        json_response(['success' => true, 'message' => 'Xush kelibsiz!', 'redirect' => '/dashboard']);
    }

    public function logout(): void
    {
        if (session_status() === PHP_SESSION_NONE) session_start();
        session_destroy();
        json_response(['success' => true, 'redirect' => '/']);
    }

    public function forgotPassword(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $email = strtolower(trim($body['email'] ?? ''));

        if (!$email) {
            json_response(['success' => false, 'message' => 'Email kiriting'], 422);
        }
        $user = User::findByEmail($email);
        // Always return success to prevent email enumeration
        if ($user) {
            $token = bin2hex(random_bytes(32));
            User::setResetToken($user['id'], $token);
            // In production: send email with reset link
            // For demo: return token directly
        }
        json_response(['success' => true, 'message' => 'Agar bu email ro\'yxatda bo\'lsa, tiklash havolasi yuboriladi.', 'dev_token' => $user['reset_token'] ?? null]);
    }

    public function resetPassword(): void
    {
        $body  = json_decode(file_get_contents('php://input'), true) ?? [];
        $token    = trim($body['token'] ?? '');
        $password = $body['password'] ?? '';
        $confirm  = $body['password_confirm'] ?? '';

        if (!$token || !$password) {
            json_response(['success' => false, 'message' => 'Token va yangi parol talab qilinadi'], 422);
        }
        if (strlen($password) < 6) {
            json_response(['success' => false, 'message' => 'Parol kamida 6 ta belgi'], 422);
        }
        if ($password !== $confirm) {
            json_response(['success' => false, 'message' => 'Parollar mos kelmadi'], 422);
        }

        $user = \App\Core\Database::fetchOne(
            "SELECT * FROM users WHERE reset_token=? AND reset_token_expires_at > NOW()",
            [$token]
        );
        if (!$user) {
            json_response(['success' => false, 'message' => 'Token yaroqsiz yoki muddati o\'tgan'], 400);
        }

        \App\Core\Database::update('users', ['password' => password_hash($password, PASSWORD_BCRYPT)], 'id=?', [$user['id']]);
        User::clearResetToken($user['id']);
        json_response(['success' => true, 'message' => 'Parol muvaffaqiyatli yangilandi!', 'redirect' => '/login']);
    }

    public function me(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $user = User::find($_SESSION['user']['id']);
        unset($user['password'], $user['reset_token'], $user['reset_token_expires_at']);
        json_response(['success' => true, 'user' => $user]);
    }
}
