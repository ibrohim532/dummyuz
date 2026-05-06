<?php

namespace App\Models;

use App\Core\Database;
use Faker\Factory as Faker;

class Project
{
    public static function forUser(int $userId): array
    {
        return Database::fetchAll(
            "SELECT p.*, COUNT(pr.id) as record_count 
             FROM projects p 
             LEFT JOIN project_records pr ON p.id=pr.project_id 
             WHERE p.user_id=? 
             GROUP BY p.id 
             ORDER BY p.created_at DESC",
            [$userId]
        );
    }

    public static function find(int $id, int $userId = 0): ?array
    {
        $sql = "SELECT * FROM projects WHERE id=?";
        $params = [$id];
        if ($userId) { $sql .= " AND user_id=?"; $params[] = $userId; }
        return Database::fetchOne($sql, $params) ?: null;
    }

    public static function findBySlug(string $slug): ?array
    {
        return Database::fetchOne("SELECT * FROM projects WHERE slug=? AND is_active=1", [$slug]) ?: null;
    }

    public static function findByApiKey(string $key): ?array
    {
        return Database::fetchOne("SELECT * FROM projects WHERE api_key=? AND is_active=1", [$key]) ?: null;
    }

    public static function create(int $userId, string $name, string $schemaType = 'users', string $desc = ''): int
    {
        $baseSlug = slug($name);
        $slug = $baseSlug;
        $i = 1;
        while (Database::fetchOne("SELECT id FROM projects WHERE slug=?", [$slug])) {
            $slug = $baseSlug . '-' . $i++;
        }
        $id = Database::insert('projects', [
            'user_id'     => $userId,
            'name'        => $name,
            'slug'        => $slug,
            'description' => $desc,
            'schema_type' => $schemaType,
            'api_key'     => generate_api_key(),
            'created_at'  => date('Y-m-d H:i:s'),
        ]);
        // Generate fake records
        self::generateFakeData($id, $schemaType, 10);
        return $id;
    }

    public static function generateFakeData(int $projectId, string $schemaType, int $count = 10): void
    {
        $faker = Faker::create('uz_UZ');
        for ($i = 0; $i < $count; $i++) {
            $data = self::fakeRecord($faker, $schemaType);
            Database::insert('project_records', [
                'project_id' => $projectId,
                'data'       => json_encode($data),
                'created_at' => date('Y-m-d H:i:s', strtotime("-" . rand(0, 30) . " days")),
            ]);
        }
    }

    public static function fakeRecord(\Faker\Generator $faker, string $schemaType): array
    {
        switch ($schemaType) {
            case 'products':
                return [
                    'name'        => $faker->words(rand(2, 4), true),
                    'price'       => $faker->numberBetween(10000, 500000),
                    'category'    => $faker->randomElement(['Elektronika', 'Kiyim', 'Oziq-ovqat', 'Sport', 'Uy-ro\'zg\'or']),
                    'stock'       => $faker->numberBetween(0, 999),
                    'description' => $faker->sentence(10),
                    'image'       => 'https://picsum.photos/seed/' . $faker->word . '/400/400',
                    'rating'      => round($faker->randomFloat(1, 1, 5), 1),
                    'sku'         => strtoupper($faker->bothify('??-####')),
                ];
            case 'posts':
                return [
                    'title'      => $faker->sentence(rand(4, 8)),
                    'body'       => $faker->paragraphs(rand(2, 4), true),
                    'author'     => $faker->name,
                    'tags'       => $faker->randomElements(['tech', 'news', 'sport', 'culture', 'economy'], rand(1, 3)),
                    'views'      => $faker->numberBetween(0, 100000),
                    'likes'      => $faker->numberBetween(0, 5000),
                    'published'  => $faker->boolean(80),
                    'created_at' => $faker->dateTimeThisYear->format('Y-m-d H:i:s'),
                ];
            case 'locations':
                return [
                    'name'      => $faker->city,
                    'address'   => $faker->address,
                    'lat'       => $faker->latitude(37, 42),
                    'lng'       => $faker->longitude(56, 74),
                    'region'    => $faker->randomElement(['Toshkent', 'Samarqand', 'Buxoro', 'Namangan', 'Andijon', 'Farg\'ona']),
                    'zip'       => $faker->numerify('#####'),
                    'phone'     => $faker->phoneNumber,
                    'type'      => $faker->randomElement(['office', 'store', 'warehouse', 'home']),
                ];
            case 'orders':
                return [
                    'order_number' => 'ORD-' . $faker->numerify('######'),
                    'customer'     => $faker->name,
                    'email'        => $faker->email,
                    'total'        => $faker->numberBetween(50000, 2000000),
                    'status'       => $faker->randomElement(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
                    'items'        => $faker->numberBetween(1, 10),
                    'address'      => $faker->address,
                    'created_at'   => $faker->dateTimeThisYear->format('Y-m-d H:i:s'),
                ];
            default: // users
                return [
                    'first_name' => $faker->firstName,
                    'last_name'  => $faker->lastName,
                    'email'      => $faker->unique()->safeEmail,
                    'phone'      => $faker->phoneNumber,
                    'address'    => $faker->address,
                    'city'       => $faker->city,
                    'country'    => 'Uzbekistan',
                    'age'        => $faker->numberBetween(18, 70),
                    'gender'     => $faker->randomElement(['male', 'female']),
                    'avatar'     => 'https://i.pravatar.cc/150?u=' . $faker->uuid,
                    'created_at' => $faker->dateTimeThisYear->format('Y-m-d H:i:s'),
                ];
        }
    }

    public static function getRecords(int $projectId, int $page = 1, int $limit = 20): array
    {
        $offset = ($page - 1) * $limit;
        $total = (int) Database::fetchOne("SELECT COUNT(*) as c FROM project_records WHERE project_id=?", [$projectId])['c'];
        $rows = Database::fetchAll(
            "SELECT * FROM project_records WHERE project_id=? ORDER BY id DESC LIMIT ? OFFSET ?",
            [$projectId, $limit, $offset]
        );
        $items = array_map(fn($r) => array_merge(['id' => $r['id']], json_decode($r['data'], true), ['created_at' => $r['created_at'], 'updated_at' => $r['updated_at']]), $rows);
        return [
            'data'  => $items,
            'total' => $total,
            'page'  => $page,
            'limit' => $limit,
            'pages' => (int) ceil($total / $limit),
        ];
    }

    public static function getRecord(int $projectId, int $id): ?array
    {
        $row = Database::fetchOne("SELECT * FROM project_records WHERE project_id=? AND id=?", [$projectId, $id]);
        if (!$row) return null;
        return array_merge(['id' => $row['id']], json_decode($row['data'], true), ['created_at' => $row['created_at'], 'updated_at' => $row['updated_at']]);
    }

    public static function createRecord(int $projectId, array $data): array
    {
        unset($data['id'], $data['created_at'], $data['updated_at']);
        $id = Database::insert('project_records', [
            'project_id' => $projectId,
            'data'       => json_encode($data),
            'created_at' => date('Y-m-d H:i:s'),
        ]);
        return array_merge(['id' => $id], $data, ['created_at' => date('Y-m-d H:i:s')]);
    }

    public static function updateRecord(int $projectId, int $id, array $data): ?array
    {
        unset($data['id'], $data['created_at']);
        $existing = Database::fetchOne("SELECT * FROM project_records WHERE project_id=? AND id=?", [$projectId, $id]);
        if (!$existing) return null;
        $merged = array_merge(json_decode($existing['data'], true), $data);
        Database::update('project_records', ['data' => json_encode($merged), 'updated_at' => date('Y-m-d H:i:s')], 'id=?', [$id]);
        return array_merge(['id' => $id], $merged, ['updated_at' => date('Y-m-d H:i:s')]);
    }

    public static function deleteRecord(int $projectId, int $id): bool
    {
        return Database::delete('project_records', 'project_id=? AND id=?', [$projectId, $id]) > 0;
    }

    public static function logRequest(int $projectId, string $method, string $endpoint, int $status = 200): void
    {
        Database::insert('api_logs', [
            'project_id'  => $projectId,
            'method'      => $method,
            'endpoint'    => $endpoint,
            'status_code' => $status,
            'ip_address'  => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1',
            'created_at'  => date('Y-m-d H:i:s'),
        ]);
        Database::update('projects', ['total_requests' => Database::fetchOne("SELECT total_requests FROM projects WHERE id=?", [$projectId])['total_requests'] + 1], 'id=?', [$projectId]);
    }
}
