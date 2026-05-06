<?php

namespace App\Core;

class View
{
    public static function render(string $template, array $data = [], bool $return = false): ?string
    {
        $file = base_path("../resources/views/{$template}.php");
        if (!file_exists($file)) {
            throw new \RuntimeException("View [{$template}] not found at: $file");
        }
        extract($data, EXTR_SKIP);
        if ($return) {
            ob_start();
            require $file;
            return ob_get_clean();
        }
        require $file;
        return null;
    }
}
