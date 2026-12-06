<?php

namespace App\Http\Middleware;

use App\Models\Admin;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * Signed-in, active admins only.
 *  · Signs the session out after the idle limit, and after the absolute limit whatever happens.
 *  · Signs it out when the account was deactivated, or its sessions were revoked (password change, role change,
 *    "sign out everywhere"): the session carries the account's session_version and must still match it.
 *  · Every change (anything but GET) must carry "X-Requested-With: meriity-admin" and, when the browser sends an
 *    Origin, come from this site. With the SameSite=Strict cookie, that stops cross-site request forgery.
 *  · Accounts told to change their password can only do that (and see who they are, and sign out).
 */
class AdminOnly
{
    private const ALLOWED_WHILE_PASSWORD_CHANGE = ['admin/me', 'admin/password', 'admin/logout'];

    public function handle(Request $request, Closure $next): Response
    {
        $guard = Auth::guard('web');
        /** @var Admin|null $admin */
        $admin = $guard->user();
        $session = $request->session();

        $expired = fn (string $why) => $this->signOut($request, $why);

        if (! $admin) {
            return response()->json(['message' => 'Please sign in.'], 401);
        }
        if (! $admin->is_active) {
            return $expired('Your account has been switched off.');
        }
        if ((int) $session->get('admin.version') !== (int) $admin->session_version) {
            return $expired('You were signed out because your account changed. Please sign in again.');
        }
        $now = time();
        if ($now - (int) $session->get('admin.seen', 0) > config('meriity.idle_minutes') * 60) {
            return $expired('You were signed out after a period of inactivity.');
        }
        if ($now - (int) $session->get('admin.at', 0) > config('meriity.absolute_hours') * 3600) {
            return $expired('Your session has ended. Please sign in again.');
        }

        if (! $request->isMethod('GET')) {
            if ($request->header('X-Requested-With') !== 'meriity-admin') {
                return response()->json(['message' => 'Missing request header.'], 403);
            }
            $origin = $request->headers->get('Origin');
            if ($origin && ! $this->sameSite($origin, $request)) {
                return response()->json(['message' => 'Request from another site refused.'], 403);
            }
        }

        if ($admin->must_change_password && ! in_array($request->path(), self::ALLOWED_WHILE_PASSWORD_CHANGE, true)) {
            return response()->json(['message' => 'Please choose a new password first.', 'code' => 'password_change_required'], 403);
        }

        $session->put('admin.seen', $now);

        return $next($request);
    }

    private function signOut(Request $request, string $message): Response
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();

        return response()->json(['message' => $message, 'code' => 'signed_out'], 401);
    }

    private function sameSite(string $origin, Request $request): bool
    {
        $host = parse_url($origin, PHP_URL_HOST);
        if ($host === $request->getHost()) {
            return true;
        }
        // Local development: the Next dev server calling `php artisan serve`.
        return in_array(rtrim($origin, '/'), config('cors.allowed_origins', []), true);
    }
}
