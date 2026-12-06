<?php
/*
 * demo.meriity.com/api/ → the Laravel app (backend-laravel), which lives OUTSIDE the website:
 *
 *   domains/demo.meriity.com/
 *   ├── meriity-api/     ← the Laravel app (app, vendor, .env, storage…), uploaded once and updated over SSH
 *   └── public_html/     ← this website (the Next.js build); this file is public_html/api/index.php
 *
 * Before 30 Nov this folder held a plain PHP API (kept in backend-php/ in the repo).
 */

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

$app = dirname(__DIR__, 2) . '/meriity-api';

if (!is_file($app . '/vendor/autoload.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['message' => 'The API is not installed yet (meriity-api/vendor is missing). See ADMIN-SETUP.md.']);
    exit;
}

if (file_exists($maintenance = $app . '/storage/framework/maintenance.php')) {
    require $maintenance;
}

require $app . '/vendor/autoload.php';

(require_once $app . '/bootstrap/app.php')->handleRequest(Request::capture());
