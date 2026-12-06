<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

/*
 * Meriity API. Served from demo.meriity.com/api/ (public_html/api/index.php loads this app), so routes have no
 * "api" prefix of their own: /api/contact on the site is the "contact" route here.
 */
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        apiPrefix: '',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Hostinger sits behind a proxy: trust it for the visitor's IP (rate limits) and HTTPS (secure cookies).
        $middleware->trustProxies(at: '*');
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        $middleware->alias([
            'admin' => \App\Http\Middleware\AdminOnly::class,
            'perm' => \App\Http\Middleware\Permission::class,
            'honeypot' => \App\Http\Middleware\Honeypot::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Every response is JSON (the site's forms and the admin panel both expect it).
        $exceptions->shouldRenderJsonWhen(fn (Request $request, Throwable $e) => true);
        $exceptions->render(function (NotFoundHttpException $e) {
            return response()->json(['message' => 'Not found.'], 404);
        });
        // A missing table means the migrations haven't been run yet; say so instead of a bare 500.
        $exceptions->render(function (\Illuminate\Database\QueryException $e) {
            if (str_contains($e->getMessage(), '42S02') || str_contains($e->getMessage(), 'no such table')) {
                return response()->json(['message' => 'The database is not set up yet. Run php artisan migrate on the server.'], 503);
            }

            return null; // anything else: Laravel's normal JSON 500 (details only when APP_DEBUG=true)
        });
    })
    ->create();
