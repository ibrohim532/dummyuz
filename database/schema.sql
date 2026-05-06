-- dummy.uz database schema
-- MySQL 5.7+ / 8.0+

-- Users table
CREATE TABLE IF NOT EXISTS `users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(191) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `balance` DECIMAL(15,2) DEFAULT 0.00,
    `plan_id` INT UNSIGNED DEFAULT NULL,
    `plan_expires_at` DATETIME DEFAULT NULL,
    `email_verified_at` DATETIME DEFAULT NULL,
    `reset_token` VARCHAR(100) DEFAULT NULL,
    `reset_token_expires_at` DATETIME DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Plans/Tariffs table
CREATE TABLE IF NOT EXISTS `plans` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `slug` VARCHAR(100) NOT NULL UNIQUE,
    `price` DECIMAL(15,2) DEFAULT 0.00,
    `requests_per_day` INT DEFAULT 100,
    `projects_limit` INT DEFAULT 1,
    `records_per_project` INT DEFAULT 100,
    `features` JSON DEFAULT NULL,
    `is_popular` TINYINT(1) DEFAULT 0,
    `is_active` TINYINT(1) DEFAULT 1,
    `sort_order` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default plans
INSERT INTO `plans` (`name`, `slug`, `price`, `requests_per_day`, `projects_limit`, `records_per_project`, `features`, `is_popular`, `sort_order`) VALUES
('Free', 'free', 0.00, 100, 1, 50, '["100 ta so\'rov/kun","1 ta loyiha","50 ta yozuv","Asosiy endpoint\'lar","Community support"]', 0, 1),
('Starter', 'starter', 49000.00, 5000, 5, 500, '["5,000 ta so\'rov/kun","5 ta loyiha","500 ta yozuv","Barcha endpoint\'lar","Email support","API docs"]', 0, 2),
('Pro', 'pro', 149000.00, 50000, 20, 5000, '["50,000 ta so\'rov/kun","20 ta loyiha","5,000 ta yozuv","Custom schema","Priority support","Webhooks"]', 1, 3),
('Business', 'business', 399000.00, 500000, 100, 50000, '["500,000 ta so\'rov/kun","100 ta loyiha","50,000 ta yozuv","Custom domain","Dedicated support","SLA 99.9%"]', 0, 4);

-- Projects table
CREATE TABLE IF NOT EXISTS `projects` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT UNSIGNED NOT NULL,
    `name` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(200) NOT NULL,
    `description` TEXT DEFAULT NULL,
    `schema_type` VARCHAR(50) DEFAULT 'users',
    `api_key` VARCHAR(64) NOT NULL UNIQUE,
    `total_requests` INT DEFAULT 0,
    `is_active` TINYINT(1) DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `user_slug` (`user_id`, `slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Project Records (fake data)
CREATE TABLE IF NOT EXISTS `project_records` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `data` JSON NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Balance transactions
CREATE TABLE IF NOT EXISTS `transactions` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT UNSIGNED NOT NULL,
    `type` ENUM('deposit','purchase','refund') DEFAULT 'deposit',
    `amount` DECIMAL(15,2) NOT NULL,
    `description` VARCHAR(255) DEFAULT NULL,
    `balance_before` DECIMAL(15,2) DEFAULT 0.00,
    `balance_after` DECIMAL(15,2) DEFAULT 0.00,
    `status` ENUM('pending','completed','failed') DEFAULT 'completed',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- API Request logs
CREATE TABLE IF NOT EXISTS `api_logs` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `project_id` INT UNSIGNED NOT NULL,
    `method` VARCHAR(10) NOT NULL,
    `endpoint` VARCHAR(255) NOT NULL,
    `status_code` INT DEFAULT 200,
    `ip_address` VARCHAR(45) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Indexes
CREATE INDEX idx_projects_user ON projects(user_id);
CREATE INDEX idx_records_project ON project_records(project_id);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_api_logs_project ON api_logs(project_id, created_at);
