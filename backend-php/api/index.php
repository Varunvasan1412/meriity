<?php
/*
 * Meriity API — one entry point for everything under /api/.
 * Runs on any PHP 8.1+ host with MySQL (Hostinger shared hosting included). Settings: see config.sample.php.
 *
 *   Public (the website's forms)          Admin (/admin panel, signed-in only)
 *   GET  /api/health                      GET  /api/admin/status | me | stats | admins
 *   POST /api/contact                     POST /api/admin/setup | login | logout | password | admins
 *   POST /api/newsletter                  GET  /api/admin/{enquiries|applications|subscribers|downloads}[?q,status,page]
 *   POST /api/downloads                   GET  /api/admin/{…}/export   (CSV)      GET /api/admin/{…}/facets
 *   POST /api/applications (multipart)    GET|PATCH|DELETE /api/admin/{…}/{id}    GET /api/admin/applications/{id}/cv
 */

declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(E_ALL);

require __DIR__ . '/lib/core.php';
require __DIR__ . '/lib/schema.php';
require __DIR__ . '/routes/public.php';
require __DIR__ . '/routes/admin.php';

set_exception_handler(function (Throwable $e): void {
    error_log('[meriity-api] ' . $e::class . ': ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    if ($e instanceof PDOException && !schema_ready_quiet()) fail(503, 'The API is not set up yet. Open /admin to finish setup.');
    fail(500, 'Something went wrong on our side. Please try again.');
});

function schema_ready_quiet(): bool
{
    try {
        return schema_ready();
    } catch (Throwable) {
        return false;
    }
}

send_cors();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Route = the path after /api/, without slashes at either end (works with the .htaccess rewrite and `php -S`).
$uri = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$path = preg_replace('~^.*?/api/~', '', rawurldecode($uri), 1) ?? '';
$path = trim(preg_replace('~^index\.php/?~', '', $path) ?? '', '/');

config(); // fail early with a clear message when settings are missing

if (str_starts_with($path, 'admin/') || $path === 'admin') {
    route_admin($method, $path);
}
route_public($method, $path);
