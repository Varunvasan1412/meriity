<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Route guard: ->middleware('perm:{inbox}.edit'). "{inbox}" is filled in from the route. */
class Permission
{
    public function handle(Request $request, Closure $next, string $permission): Response
    {
        $permission = str_replace('{inbox}', (string) $request->route('inbox'), $permission);
        if (! $request->user()?->allows($permission)) {
            return response()->json(['message' => "Your role doesn't allow this.", 'code' => 'forbidden'], 403);
        }

        return $next($request);
    }
}
