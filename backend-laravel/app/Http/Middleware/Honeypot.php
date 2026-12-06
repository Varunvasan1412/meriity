<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Every form has a hidden "_hp" field. People never fill it in; bots do. Their message is quietly dropped. */
class Honeypot
{
    public function handle(Request $request, Closure $next): Response
    {
        if (filled($request->input('_hp')) || filled($request->input('website_url'))) {
            return response()->json(['message' => 'Thanks!'], 201);
        }

        return $next($request);
    }
}
