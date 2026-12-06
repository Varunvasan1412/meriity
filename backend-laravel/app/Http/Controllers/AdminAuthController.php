<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Support\Audit;
use App\Support\Totp;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

/**
 * Setup, sign-in (with optional two-step code), sign-out, the signed-in admin's own password, two-step sign-in and
 * sessions. (The team, roles and other people's accounts are in TeamController.)
 */
class AdminAuthController extends Controller
{
    /** Strong passwords: 12+ characters with mixed case, numbers and a symbol, not in known data breaches. */
    public static function passwordRule(): Password
    {
        return Password::min(12)->letters()->mixedCase()->numbers()->symbols()->uncompromised();
    }

    /** Is there an admin yet? The panel shows setup, sign-in or a "run the migrations" notice from this. */
    public function status(): JsonResponse
    {
        if (! Schema::hasTable('admins')) {
            return response()->json(['installed' => false, 'setupOpen' => false, 'migrated' => false]);
        }
        $has = Admin::query()->exists();

        return response()->json(['installed' => $has, 'setupOpen' => ! $has && filled(config('meriity.setup_key')), 'migrated' => true]);
    }

    /** Creates the first account (an owner). Needs MERIITY_SETUP_KEY and only works while no admin exists. */
    public function setup(Request $request): JsonResponse
    {
        if (Admin::query()->exists()) {
            return response()->json(['message' => 'Setup is already done. Please sign in.'], 409);
        }
        $key = (string) config('meriity.setup_key');
        if ($key === '' || ! hash_equals($key, (string) $request->input('setupKey'))) {
            Audit::log('auth.setup_failed');

            return response()->json(['message' => 'The setup key is not right.', 'errors' => ['setupKey' => ['The setup key is not right.']]], 403);
        }
        $d = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190'],
            'password' => ['required', 'string', 'max:200', self::passwordRule()],
        ]);
        $admin = Admin::create(['name' => $d['name'], 'email' => Str::lower($d['email']), 'password' => $d['password'], 'role' => 'owner', 'password_changed_at' => now()]);
        $this->signIn($request, $admin);
        Audit::log('auth.setup', 'admin', $admin->id);

        return response()->json(['message' => 'Admin account created.'], 201);
    }

    /**
     * Step 1: email and password. Wrong passwords count against the account (locked after 5 for 15 minutes) and
     * against the IP (route throttle). With two-step sign-in on, this only opens step 2.
     */
    public function login(Request $request): JsonResponse
    {
        $email = Str::lower(trim((string) $request->input('email')));
        $lockKey = 'login-lock:'.sha1($email);
        $max = (int) config('meriity.lockout_attempts');
        if (RateLimiter::tooManyAttempts($lockKey, $max)) {
            $mins = max(1, (int) ceil(RateLimiter::availableIn($lockKey) / 60));

            return response()->json(['message' => "Too many wrong attempts. This account is locked for $mins more minute".($mins === 1 ? '' : 's').'.'], 429);
        }

        /** @var Admin|null $admin */
        $admin = Admin::where('email', $email)->first();
        $ok = Auth::guard('web')->validate(['email' => $email, 'password' => (string) $request->input('password')]);
        if (! $ok || ! $admin) {
            RateLimiter::hit($lockKey, config('meriity.lockout_minutes') * 60);
            Audit::log('auth.login_failed', 'admin', $admin?->id, ['email' => $email], $admin?->id);
            $left = $max - RateLimiter::attempts($lockKey);
            $warn = $left > 0 && $left <= 2 ? " $left more wrong attempt".($left === 1 ? '' : 's').' will lock the account.' : '';

            return response()->json(['message' => 'That email and password do not match.'.$warn], 401);
        }
        if (! $admin->is_active) {
            Audit::log('auth.login_blocked', 'admin', $admin->id, [], $admin->id);

            return response()->json(['message' => 'This account has been switched off. Ask an owner to turn it back on.'], 403);
        }
        RateLimiter::clear($lockKey);

        if ($admin->hasTwoFactor()) {
            $request->session()->regenerate();
            $request->session()->put('login.pending', ['id' => $admin->id, 'at' => time()]);

            return response()->json(['twoFactor' => true, 'message' => 'Enter the code from your authenticator app.']);
        }

        $this->signIn($request, $admin);

        return response()->json(['message' => 'Signed in.']);
    }

    /** Step 2: the 6-digit code (or a recovery code) within 5 minutes of step 1. */
    public function loginTwoFactor(Request $request): JsonResponse
    {
        $pending = $request->session()->get('login.pending');
        if (! $pending || time() - (int) $pending['at'] > 300) {
            $request->session()->forget('login.pending');

            return response()->json(['message' => 'That took too long. Please sign in again.', 'code' => 'restart'], 401);
        }
        /** @var Admin|null $admin */
        $admin = Admin::find($pending['id']);
        if (! $admin || ! $admin->is_active || ! $admin->hasTwoFactor()) {
            return response()->json(['message' => 'Please sign in again.', 'code' => 'restart'], 401);
        }
        if (! $this->checkSecondFactor($admin, trim((string) $request->input('code')))) {
            Audit::log('auth.2fa_failed', 'admin', $admin->id, [], $admin->id);

            return response()->json(['message' => "That code didn't work. Check the time on your phone, or use a recovery code.", 'errors' => ['code' => ["That code didn't work."]]], 422);
        }
        $request->session()->forget('login.pending');
        $this->signIn($request, $admin);

        return response()->json(['message' => 'Signed in.']);
    }

    public function logout(Request $request): JsonResponse
    {
        if ($id = Auth::guard('web')->id()) {
            Audit::log('auth.logout', 'admin', $id);
        }
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Signed out.']);
    }

    public function me(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $at = (int) $request->session()->get('admin.at');

        return response()->json([
            'admin' => $me->toPanel() + ['permissions' => $me->permissions()],
            'roles' => collect(Admin::roles())->map(fn ($r, $k) => ['key' => $k, 'label' => $r['label'], 'summary' => $r['summary']])->values(),
            'session' => [
                'signed_in_at' => gmdate('Y-m-d H:i:s', $at),
                'idle_minutes' => config('meriity.idle_minutes'),
                'ends_at' => gmdate('Y-m-d H:i:s', $at + config('meriity.absolute_hours') * 3600),
            ],
        ]);
    }

    /** Update your own profile (just the display name; email and role are changed by an owner/admin in Team). */
    public function updateMe(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $d = $request->validate(['name' => ['required', 'string', 'min:2', 'max:120', 'regex:/^[^<>]+$/u']], [
            'name.regex' => 'The name can\'t contain < or >.',
        ]);
        $old = $me->name;
        $me->name = trim($d['name']);
        $me->save();
        Audit::log('auth.profile_updated', 'admin', $me->id, ['from' => $old, 'to' => $me->name]);

        return response()->json(['message' => 'Your name has been updated.']);
    }

    /** Change your own password. Signs out every other session. */
    public function password(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        if (! Hash::check((string) $request->input('current'), $me->password)) {
            return response()->json(['message' => 'Your current password is not right.', 'errors' => ['current' => ['Your current password is not right.']]], 422);
        }
        $d = $request->validate(['password' => ['required', 'string', 'max:200', 'different:current', self::passwordRule()]], [
            'password.different' => 'The new password must be different from the current one.',
        ], ['password' => 'new password']);
        $me->forceFill(['password' => $d['password'], 'must_change_password' => false, 'password_changed_at' => now()]);
        $me->session_version++;
        $me->save();
        $request->session()->put('admin.version', $me->session_version); // keep this session
        Audit::log('auth.password_changed', 'admin', $me->id);

        return response()->json(['message' => 'Password changed. Any other sessions were signed out.']);
    }

    /** Signs out every session of this account except this one. */
    public function revokeOtherSessions(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        if (! Hash::check((string) $request->input('password'), $me->password)) {
            return response()->json(['message' => 'Your password is not right.', 'errors' => ['password' => ['Your password is not right.']]], 422);
        }
        $me->session_version++;
        $me->save();
        $request->session()->put('admin.version', $me->session_version);
        Audit::log('auth.sessions_revoked', 'admin', $me->id);

        return response()->json(['message' => 'Every other session has been signed out.']);
    }

    /* ---------- two-step sign-in ---------- */

    /** Starts setup: a new secret for the authenticator app (kept in the session until confirmed). */
    public function twoFactorStart(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $secret = Totp::newSecret();
        $request->session()->put('2fa.pending', $secret);

        return response()->json(['secret' => trim(chunk_split($secret, 4, ' ')), 'uri' => Totp::uri($secret, $me->email)]);
    }

    /** Confirms setup with a code from the app; returns the recovery codes (shown once). */
    public function twoFactorConfirm(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $secret = $request->session()->get('2fa.pending');
        if (! $secret) {
            return response()->json(['message' => 'Start again: open two-step sign-in setup.'], 422);
        }
        $step = Totp::verify($secret, (string) $request->input('code'));
        if ($step === null) {
            return response()->json(['message' => "That code didn't match. Check the time on your phone and try the newest code.", 'errors' => ['code' => ["That code didn't match."]]], 422);
        }
        $codes = Totp::recoveryCodes();
        $me->forceFill([
            'two_factor_secret' => $secret,
            'two_factor_recovery_codes' => array_map(fn ($c) => Hash::make($c), $codes),
            'two_factor_enabled_at' => now(),
            'two_factor_last_step' => $step,
        ])->save();
        $request->session()->forget('2fa.pending');
        Audit::log('auth.2fa_enabled', 'admin', $me->id);

        return response()->json(['message' => 'Two-step sign-in is on.', 'recoveryCodes' => $codes]);
    }

    public function twoFactorDisable(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        if (! Hash::check((string) $request->input('password'), $me->password)) {
            return response()->json(['message' => 'Your password is not right.', 'errors' => ['password' => ['Your password is not right.']]], 422);
        }
        $me->forceFill(['two_factor_secret' => null, 'two_factor_recovery_codes' => null, 'two_factor_enabled_at' => null, 'two_factor_last_step' => null])->save();
        Audit::log('auth.2fa_disabled', 'admin', $me->id);

        return response()->json(['message' => 'Two-step sign-in is off.']);
    }

    public function twoFactorRecoveryCodes(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        if (! $me->hasTwoFactor() || ! Hash::check((string) $request->input('password'), $me->password)) {
            return response()->json(['message' => 'Your password is not right.', 'errors' => ['password' => ['Your password is not right.']]], 422);
        }
        $codes = Totp::recoveryCodes();
        $me->forceFill(['two_factor_recovery_codes' => array_map(fn ($c) => Hash::make($c), $codes)])->save();
        Audit::log('auth.2fa_recovery_regenerated', 'admin', $me->id);

        return response()->json(['recoveryCodes' => $codes]);
    }

    /* ---------- helpers ---------- */

    private function checkSecondFactor(Admin $admin, string $code): bool
    {
        $digits = preg_replace('/\s/', '', $code) ?? '';
        if (preg_match('/^\d{6}$/', $digits)) {
            $step = Totp::verify((string) $admin->two_factor_secret, $digits, $admin->two_factor_last_step);
            if ($step === null) {
                return false;
            }
            $admin->forceFill(['two_factor_last_step' => $step])->save();

            return true;
        }
        // Recovery code: each works once.
        $code = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $code) ?? '');
        if (strlen($code) !== 8) {
            return false;
        }
        $code = substr($code, 0, 4).'-'.substr($code, 4);
        $left = $admin->two_factor_recovery_codes ?? [];
        foreach ($left as $i => $hash) {
            if (Hash::check($code, $hash)) {
                unset($left[$i]);
                $admin->forceFill(['two_factor_recovery_codes' => array_values($left)])->save();
                Audit::log('auth.recovery_code_used', 'admin', $admin->id, ['left' => count($left)], $admin->id);

                return true;
            }
        }

        return false;
    }

    private function signIn(Request $request, Admin $admin): void
    {
        Auth::guard('web')->login($admin);
        $request->session()->regenerate();
        $request->session()->put(['admin.at' => time(), 'admin.seen' => time(), 'admin.version' => (int) $admin->session_version]);
        $admin->forceFill(['last_login_at' => now(), 'last_login_ip' => $request->ip()])->save();
        Audit::log('auth.login', 'admin', $admin->id, ['two_factor' => $admin->hasTwoFactor()], $admin->id);
    }
}
