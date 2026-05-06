<?php

namespace App\Controllers;

use App\Models\User;
use App\Models\Project;
use App\Models\Plan;
use App\Core\Database;

class DashboardController
{
    public function stats(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $userId = $_SESSION['user']['id'];
        $user   = User::find($userId);
        unset($user['password'], $user['reset_token']);

        $projects = Project::forUser($userId);
        $plan     = $user['plan_id'] ? Plan::find($user['plan_id']) : null;
        $txns     = User::transactions($userId, 5);
        $totalRequests = array_sum(array_column($projects, 'total_requests'));

        json_response([
            'success'        => true,
            'user'           => $user,
            'plan'           => $plan,
            'projects'       => $projects,
            'transactions'   => $txns,
            'total_requests' => $totalRequests,
        ]);
    }

    public function topUp(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $body   = json_decode(file_get_contents('php://input'), true) ?? [];
        $amount = (float) ($body['amount'] ?? 0);

        if ($amount < 1000) {
            json_response(['success' => false, 'message' => 'Minimum to\'ldirish summasi 1,000 so\'m'], 422);
        }
        if ($amount > 10000000) {
            json_response(['success' => false, 'message' => 'Maksimal to\'ldirish summasi 10,000,000 so\'m'], 422);
        }

        $userId = $_SESSION['user']['id'];
        User::updateBalance($userId, $amount, 'deposit', 'Balansni to\'ldirish');
        $user = User::find($userId);
        $_SESSION['user'] = $user;

        json_response([
            'success'  => true,
            'message'  => format_price($amount) . ' muvaffaqiyatli qo\'shildi!',
            'balance'  => $user['balance'],
        ]);
    }

    public function buyPlan(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $body   = json_decode(file_get_contents('php://input'), true) ?? [];
        $planId = (int) ($body['plan_id'] ?? 0);

        $result = Plan::purchase($_SESSION['user']['id'], $planId);
        if ($result['success']) {
            $user = User::find($_SESSION['user']['id']);
            $_SESSION['user'] = $user;
        }
        json_response($result);
    }

    public function plans(): void
    {
        $plans = Plan::all();
        foreach ($plans as &$p) {
            $p['features'] = json_decode($p['features'], true);
        }
        json_response(['success' => true, 'plans' => $plans]);
    }

    // Projects
    public function getProjects(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $projects = Project::forUser($_SESSION['user']['id']);
        json_response(['success' => true, 'projects' => $projects]);
    }

    public function createProject(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $body   = json_decode(file_get_contents('php://input'), true) ?? [];
        $userId = $_SESSION['user']['id'];
        $user   = User::find($userId);
        $plan   = $user['plan_id'] ? Plan::find($user['plan_id']) : null;
        $limit  = $plan ? (int) $plan['projects_limit'] : 1;

        $existing = Project::forUser($userId);
        if (count($existing) >= $limit) {
            json_response(['success' => false, 'message' => "Sizning tarifingizda maksimum $limit ta loyiha bo'lishi mumkin"], 403);
        }

        $name   = trim($body['name'] ?? '');
        $type   = $body['schema_type'] ?? 'users';
        $desc   = trim($body['description'] ?? '');

        if (!$name) json_response(['success' => false, 'message' => 'Loyiha nomi kiritilmadi'], 422);

        $id      = Project::create($userId, $name, $type, $desc);
        $project = Project::find($id);
        json_response(['success' => true, 'message' => 'Loyiha yaratildi!', 'project' => $project]);
    }

    public function deleteProject(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $id   = (int) ($body['project_id'] ?? 0);
        $proj = Project::find($id, $_SESSION['user']['id']);
        if (!$proj) json_response(['success' => false, 'message' => 'Loyiha topilmadi'], 404);
        Database::delete('projects', 'id=? AND user_id=?', [$id, $_SESSION['user']['id']]);
        json_response(['success' => true, 'message' => 'Loyiha o\'chirildi']);
    }

    public function regenerateKey(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $id   = (int) ($body['project_id'] ?? 0);
        $proj = Project::find($id, $_SESSION['user']['id']);
        if (!$proj) json_response(['success' => false, 'message' => 'Loyiha topilmadi'], 404);
        $newKey = generate_api_key();
        Database::update('projects', ['api_key' => $newKey], 'id=?', [$id]);
        json_response(['success' => true, 'api_key' => $newKey, 'message' => 'API kalit yangilandi']);
    }

    public function transactions(): void
    {
        \App\Middleware\AuthMiddleware::handle();
        if (session_status() === PHP_SESSION_NONE) session_start();
        $txns = User::transactions($_SESSION['user']['id'], 50);
        json_response(['success' => true, 'transactions' => $txns]);
    }
}
