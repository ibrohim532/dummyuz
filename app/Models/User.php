<?php

namespace App\Models;

use App\Core\Database;

class User
{
    public static function find(int $id): ?array
    {
        return Database::fetchOne("SELECT * FROM users WHERE id=?", [$id]) ?: null;
    }

    public static function findByEmail(string $email): ?array
    {
        return Database::fetchOne("SELECT * FROM users WHERE email=?", [$email]) ?: null;
    }

    public static function create(array $data): int
    {
        $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
        $data['created_at'] = date('Y-m-d H:i:s');
        return Database::insert('users', $data);
    }

    public static function updateBalance(int $userId, float $amount, string $type, string $desc): bool
    {
        $user = self::find($userId);
        if (!$user) return false;
        $before = (float) $user['balance'];
        $after = $type === 'deposit' ? $before + $amount : $before - $amount;
        if ($after < 0) return false;
        Database::update('users', ['balance' => $after], 'id=?', [$userId]);
        Database::insert('transactions', [
            'user_id'        => $userId,
            'type'           => $type,
            'amount'         => $amount,
            'description'    => $desc,
            'balance_before' => $before,
            'balance_after'  => $after,
            'status'         => 'completed',
            'created_at'     => date('Y-m-d H:i:s'),
        ]);
        return true;
    }

    public static function setResetToken(int $id, string $token): void
    {
        $expires = date('Y-m-d H:i:s', strtotime('+1 hour'));
        Database::update('users', [
            'reset_token'            => $token,
            'reset_token_expires_at' => $expires,
        ], 'id=?', [$id]);
    }

    public static function clearResetToken(int $id): void
    {
        Database::update('users', [
            'reset_token'            => null,
            'reset_token_expires_at' => null,
        ], 'id=?', [$id]);
    }

    public static function transactions(int $userId, int $limit = 20): array
    {
        return Database::fetchAll(
            "SELECT * FROM transactions WHERE user_id=? ORDER BY created_at DESC LIMIT ?",
            [$userId, $limit]
        );
    }
}
