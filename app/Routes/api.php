<?php

use Bramus\Router\Router;
use App\Controllers\AuthController;
use App\Controllers\DashboardController;
use App\Controllers\ProjectApiController;

// ─── Auth (all POST to /api/ajax_data with JSON body {"action":"..."}) ─────
$router->post('/api/ajax_data', function () {
    $body   = json_decode(file_get_contents('php://input'), true) ?? [];
    $action = $body['action'] ?? '';

    $auth   = new AuthController();
    $dash   = new DashboardController();

    switch ($action) {
        // Auth
        case 'register':         $auth->register(); break;
        case 'login':            $auth->login(); break;
        case 'logout':           $auth->logout(); break;
        case 'forgot_password':  $auth->forgotPassword(); break;
        case 'reset_password':   $auth->resetPassword(); break;
        case 'me':               $auth->me(); break;

        // Dashboard
        case 'stats':            $dash->stats(); break;
        case 'top_up':           $dash->topUp(); break;
        case 'buy_plan':         $dash->buyPlan(); break;
        case 'get_plans':        $dash->plans(); break;
        case 'get_projects':     $dash->getProjects(); break;
        case 'create_project':   $dash->createProject(); break;
        case 'delete_project':   $dash->deleteProject(); break;
        case 'regenerate_key':   $dash->regenerateKey(); break;
        case 'transactions':     $dash->transactions(); break;

        default:
            json_response(['success' => false, 'message' => "Unknown action: $action"], 400);
    }
});

// ─── Public Project REST API (/p/{slug}) ────────────────────────────────────
$router->get('/p/(\w[\w-]*)', function (string $slug) {
    $project = \App\Models\Project::findBySlug($slug);
    if (!$project) {
        json_response(['error' => 'Project not found'], 404);
    }
    json_response([
        'project' => $project['name'],
        'description' => $project['description'],
        'endpoints' => [
            'list'   => "GET    /p/$slug  (+ ?page=1&limit=20)",
            'show'   => "GET    /p/$slug/{id}",
            'create' => "POST   /p/$slug",
            'update' => "PUT    /p/$slug/{id}",
            'delete' => "DELETE /p/$slug/{id}",
        ],
        'auth' => 'Pass X-API-Key header',
    ]);
});

$router->get('/p/(\w[\w-]*)/(\d+)', function (string $slug, string $id) {
    (new ProjectApiController())->show($slug, (int)$id);
});

$router->post('/p/(\w[\w-]*)', function (string $slug) {
    (new ProjectApiController())->store($slug);
});

$router->put('/p/(\w[\w-]*)/(\d+)', function (string $slug, string $id) {
    (new ProjectApiController())->update($slug, (int)$id);
});

$router->patch('/p/(\w[\w-]*)/(\d+)', function (string $slug, string $id) {
    (new ProjectApiController())->update($slug, (int)$id);
});

$router->delete('/p/(\w[\w-]*)/(\d+)', function (string $slug, string $id) {
    (new ProjectApiController())->destroy($slug, (int)$id);
});

// List must come after specific /p/{slug}/{id} routes
$router->get('/p/(\w[\w-]*)', function (string $slug) {
    (new ProjectApiController())->list($slug);
});
