<?php

namespace App\Models;

use App\Core\Database;

class Plan
{
    public static function all(): array
    {
        return Database::fetchAll("SELECT * FROM plans WHERE is_active=1 ORDER BY sort_order ASC");
    }

    public static function find(int $id): ?array
    {
        return Database::fetchOne("SELECT * FROM plans WHERE id=? AND is_active=1", [$id]) ?: null;
    }

    public static function purchase(int $userId, int $planId): array
    {
        $plan = self::find($planId);
        if (!$plan) return ['success' => false, 'message' => 'Tarif topilmadi'];

        $user = User::find($userId);
        if (!$user) return ['success' => false, 'message' => 'Foydalanuvchi topilmadi'];

        $price = (float) $plan['price'];

        // Free plan
        if ($price == 0) {
            Database::update('users', [
                'plan_id'          => $planId,
                'plan_expires_at'  => date('Y-m-d H:i:s', strtotime('+30 days')),
            ], 'id=?', [$userId]);
            return ['success' => true, 'message' => "Tekin tarif faollashtirildi!"];
        }

        if ((float) $user['balance'] < $price) {
            return ['success' => false, 'message' => 'Balans yetarli emas. Iltimos balansingizni to\'ldiring.'];
        }

        User::updateBalance($userId, $price, 'purchase', "Tarif: {$plan['name']}");
        Database::update('users', [
            'plan_id'         => $planId,
            'plan_expires_at' => date('Y-m-d H:i:s', strtotime('+30 days')),
        ], 'id=?', [$userId]);

        return ['success' => true, 'message' => "{$plan['name']} tarifi muvaffaqiyatli sotib olindi!"];
    }
}
