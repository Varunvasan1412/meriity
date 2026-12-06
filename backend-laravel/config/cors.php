<?php

// The live site calls the API from the same domain, so CORS only matters for local development
// (the Next dev server on localhost:3002 calling `php artisan serve` on localhost:8000).
return [
    'paths' => ['*'],
    'allowed_methods' => ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    'allowed_origins' => array_filter(array_map('trim', explode(',', (string) env('CORS_ORIGINS', '')))),
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Content-Type', 'X-Requested-With', 'Accept'],
    'exposed_headers' => [],
    'max_age' => 600,
    'supports_credentials' => true,
];
