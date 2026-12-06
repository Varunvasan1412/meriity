<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Form and sign-in limits, per visitor IP: [requests, minutes].
        $limits = [
            'contact' => [8, 15],
            'newsletter' => [10, 15],
            'downloads' => [10, 15],
            'applications' => [5, 30],
            'login' => [10, 15],        // per IP (each account also locks after 5 wrong passwords)
            'two-factor' => [6, 5],
            'sensitive' => [10, 15],    // password changes, resets, 2FA changes
        ];
        foreach ($limits as $name => [$max, $minutes]) {
            RateLimiter::for($name, fn (Request $request) => Limit::perMinutes($minutes, $max)
                ->by($name.'|'.$request->ip())
                ->response(fn () => response()->json(['message' => 'Too many requests. Please wait a few minutes and try again.'], 429)));
        }

        // Signed-in admins: generous, but stops a stolen session from scraping everything at once.
        RateLimiter::for('admin', fn (Request $request) => Limit::perMinute(240)->by('admin|'.($request->user()?->id ?? $request->ip()))
            ->response(fn () => response()->json(['message' => 'Slow down a little and try again in a minute.'], 429)));
    }
}
