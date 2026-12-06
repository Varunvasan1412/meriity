<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Hardening headers on every API response. */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        $h = $response->headers;
        $h->set('X-Content-Type-Options', 'nosniff');
        $h->set('X-Frame-Options', 'DENY');
        $h->set('Referrer-Policy', 'no-referrer');
        $h->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
        $h->set('Cross-Origin-Resource-Policy', 'same-site');
        // JSON never needs to load anything. (Not on CV downloads: the browser's PDF viewer needs its defaults.)
        if (str_contains((string) $h->get('Content-Type'), 'json')) {
            $h->set('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
        }
        if ($request->isSecure()) {
            $h->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }
        if (! $h->has('Cache-Control') || str_contains((string) $h->get('Cache-Control'), 'no-cache')) {
            $h->set('Cache-Control', 'no-store, private');
        }
        $h->remove('X-Powered-By');

        return $response;
    }
}
