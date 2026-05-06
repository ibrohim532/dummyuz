<?php

namespace App\Controllers;

use App\Models\Project;
use App\Middleware\AuthMiddleware;

class ProjectApiController
{
    private array $project;

    private function authenticate(string $projectSlug): void
    {
        $project = Project::findBySlug($projectSlug);
        if (!$project) {
            json_response(['success' => false, 'error' => 'Project not found'], 404);
        }

        $key = $_SERVER['HTTP_X_API_KEY']
            ?? $_SERVER['HTTP_AUTHORIZATION']
            ?? $_GET['api_key']
            ?? null;

        if ($key && strpos($key, 'Bearer ') === 0) {
            $key = substr($key, 7);
        }

        if ($key !== $project['api_key']) {
            json_response(['success' => false, 'error' => 'Invalid API key. Pass X-API-Key header.'], 401);
        }

        $this->project = $project;
        Project::logRequest($project['id'], $_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI']);
    }

    public function list(string $projectSlug): void
    {
        $this->authenticate($projectSlug);
        $page  = max(1, (int) ($_GET['page'] ?? 1));
        $limit = min(100, max(1, (int) ($_GET['limit'] ?? 20)));
        $result = Project::getRecords($this->project['id'], $page, $limit);
        json_response($result);
    }

    public function show(string $projectSlug, int $id): void
    {
        $this->authenticate($projectSlug);
        $record = Project::getRecord($this->project['id'], $id);
        if (!$record) json_response(['error' => 'Record not found'], 404);
        json_response($record);
    }

    public function store(string $projectSlug): void
    {
        $this->authenticate($projectSlug);
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($body)) {
            json_response(['error' => 'Request body is empty or invalid JSON'], 400);
        }
        $record = Project::createRecord($this->project['id'], $body);
        json_response($record, 201);
    }

    public function update(string $projectSlug, int $id): void
    {
        $this->authenticate($projectSlug);
        $body = json_decode(file_get_contents('php://input'), true) ?? [];
        $record = Project::updateRecord($this->project['id'], $id, $body);
        if (!$record) json_response(['error' => 'Record not found'], 404);
        json_response($record);
    }

    public function destroy(string $projectSlug, int $id): void
    {
        $this->authenticate($projectSlug);
        $ok = Project::deleteRecord($this->project['id'], $id);
        if (!$ok) json_response(['error' => 'Record not found'], 404);
        json_response(['success' => true, 'message' => 'Record deleted', 'id' => $id]);
    }
}
