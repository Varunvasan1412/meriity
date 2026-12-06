<?php

use App\Http\Controllers\ActivityController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\FormController;
use App\Http\Controllers\TeamController;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;

/*
 * Routes, as seen from the site: demo.meriity.com/api/<route>.
 *
 * Public (the website's forms): GET health · POST contact | newsletter | downloads | applications (multipart)
 *
 * Admin (/admin panel), session cookie:
 *   status, setup, login, login/2fa, logout                                 (no sign-in needed)
 *   me, password, sessions/revoke, 2fa/{start|confirm|disable|recovery}     (any signed-in admin)
 *   stats                                                                   (shows only what the role can see)
 *   {inbox}, {inbox}/facets, {inbox}/{id}            → {inbox}.view          {inbox} = enquiries | applications | subscribers | downloads
 *   PATCH {inbox}/{id} → {inbox}.edit   DELETE → {inbox}.delete   {inbox}/export → {inbox}.export
 *   applications/{id}/cv → applications.cv
 *   team (GET, POST), team/{id} (PATCH, DELETE), team/{id}/reset-password   → team.manage (owners: team.owners)
 *   activity → activity.view
 */

Route::get('health', [FormController::class, 'health']);

// Growth Notes unsubscribe links (1 Dec): /unsubscribe/?e=…&t=… on the website calls these.
Route::get('unsubscribe', [FormController::class, 'unsubscribeCheck'])->middleware('throttle:newsletter');
Route::post('unsubscribe', [FormController::class, 'unsubscribe'])->middleware('throttle:newsletter');

Route::middleware('honeypot')->group(function () {
    Route::post('contact', [FormController::class, 'contact'])->middleware('throttle:contact');
    Route::post('newsletter', [FormController::class, 'newsletter'])->middleware('throttle:newsletter');
    Route::post('downloads', [FormController::class, 'download'])->middleware('throttle:downloads');
    Route::post('applications', [FormController::class, 'application'])->middleware('throttle:applications');
});

Route::prefix('admin')->middleware([EncryptCookies::class, AddQueuedCookiesToResponse::class, StartSession::class])->group(function () {
    Route::get('status', [AdminAuthController::class, 'status']);
    Route::post('setup', [AdminAuthController::class, 'setup'])->middleware('throttle:login');
    Route::post('login', [AdminAuthController::class, 'login'])->middleware('throttle:login');
    Route::post('login/2fa', [AdminAuthController::class, 'loginTwoFactor'])->middleware('throttle:two-factor');
    Route::post('logout', [AdminAuthController::class, 'logout']);

    Route::middleware(['admin', 'throttle:admin'])->group(function () {
        Route::get('me', [AdminAuthController::class, 'me']);
        Route::patch('me', [AdminAuthController::class, 'updateMe'])->middleware('throttle:sensitive');
        Route::post('password', [AdminAuthController::class, 'password'])->middleware('throttle:sensitive');
        Route::post('sessions/revoke', [AdminAuthController::class, 'revokeOtherSessions'])->middleware('throttle:sensitive');
        Route::post('2fa/start', [AdminAuthController::class, 'twoFactorStart']);
        Route::post('2fa/confirm', [AdminAuthController::class, 'twoFactorConfirm'])->middleware('throttle:two-factor');
        Route::post('2fa/disable', [AdminAuthController::class, 'twoFactorDisable'])->middleware('throttle:sensitive');
        Route::post('2fa/recovery', [AdminAuthController::class, 'twoFactorRecoveryCodes'])->middleware('throttle:sensitive');

        Route::get('stats', [AdminController::class, 'stats']);

        Route::middleware('perm:team.manage')->group(function () {
            Route::get('team', [TeamController::class, 'index']);
            Route::post('team', [TeamController::class, 'store'])->middleware('throttle:sensitive');
            Route::patch('team/{id}', [TeamController::class, 'update'])->whereNumber('id');
            Route::post('team/{id}/reset-password', [TeamController::class, 'resetPassword'])->whereNumber('id')->middleware('throttle:sensitive');
            Route::delete('team/{id}', [TeamController::class, 'destroy'])->whereNumber('id');
        });
        Route::get('activity', [ActivityController::class, 'index'])->middleware('perm:activity.view');

        $inbox = 'enquiries|applications|subscribers|downloads';
        Route::get('applications/{id}/cv', [AdminController::class, 'cv'])->whereNumber('id')->middleware('perm:applications.cv');
        Route::get('{inbox}/facets', [AdminController::class, 'facets'])->where('inbox', $inbox)->middleware('perm:{inbox}.view');
        Route::get('{inbox}/export', [AdminController::class, 'export'])->where('inbox', $inbox)->middleware('perm:{inbox}.export');
        Route::get('{inbox}', [AdminController::class, 'index'])->where('inbox', $inbox)->middleware('perm:{inbox}.view');
        Route::get('{inbox}/{id}', [AdminController::class, 'show'])->where('inbox', $inbox)->whereNumber('id')->middleware('perm:{inbox}.view');
        Route::patch('{inbox}/{id}', [AdminController::class, 'update'])->where('inbox', $inbox)->whereNumber('id')->middleware('perm:{inbox}.edit');
        Route::delete('{inbox}/{id}', [AdminController::class, 'destroy'])->where('inbox', $inbox)->whereNumber('id')->middleware('perm:{inbox}.delete');
    });
});
