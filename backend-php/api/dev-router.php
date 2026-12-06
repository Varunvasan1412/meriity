<?php
// Local testing only: `php -S localhost:8000 api/dev-router.php` from the folder that contains api/.
// (The live server uses api/.htaccess instead.)
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (!str_starts_with($path, '/api/')) return false;
require __DIR__ . '/index.php';
