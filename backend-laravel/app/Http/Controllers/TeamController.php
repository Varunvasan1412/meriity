<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Support\Audit;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

/**
 * The team: who can sign in and with which role. Needs "team.manage"; touching an owner (or making someone an owner)
 * also needs "team.owners". Nobody can change their own role or switch themselves off, and the last active owner
 * can't be demoted, switched off or removed.
 */
class TeamController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(['items' => Admin::query()->orderByRaw("CASE role WHEN 'owner' THEN 0 WHEN 'admin' THEN 1 WHEN 'editor' THEN 2 WHEN 'recruiter' THEN 3 ELSE 4 END")->orderBy('name')->get()->map->toPanel()]);
    }

    /** Adds someone with a temporary password; they must choose their own when they first sign in. */
    public function store(Request $request): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $request->merge(['email' => Str::lower(trim((string) $request->input('email')))]);
        $d = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190', Rule::unique('admins', 'email')],
            'role' => ['required', Rule::in(array_keys(Admin::roles()))],
            'password' => ['required', 'string', 'max:200', AdminAuthController::passwordRule()],
        ], ['email.unique' => 'That email already has an account.'], ['password' => 'temporary password']);
        if ($d['role'] === 'owner' && ! $me->allows('team.owners')) {
            return $this->forbidden('Only an owner can add another owner.');
        }
        $admin = Admin::create([...$d, 'must_change_password' => true, 'is_active' => true]);
        Audit::log('team.created', 'admin', $admin->id, ['email' => $admin->email, 'role' => $admin->role]);

        return response()->json(['message' => "{$admin->name} can now sign in. They'll choose their own password the first time.", 'item' => $admin->toPanel()], 201);
    }

    /** Change name, role, or switch the account on/off. Role or status changes sign that person out everywhere. */
    public function update(Request $request, int $id): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $admin = Admin::findOrFail($id);
        $d = $request->validate([
            'name' => ['sometimes', 'string', 'min:2', 'max:120'],
            'role' => ['sometimes', Rule::in(array_keys(Admin::roles()))],
            'is_active' => ['sometimes', 'boolean'],
        ]);
        if ($admin->id === $me->id && (isset($d['role']) || isset($d['is_active']))) {
            return $this->forbidden("You can't change your own role or switch off your own account.");
        }
        if (($admin->role === 'owner' || ($d['role'] ?? null) === 'owner') && ! $me->allows('team.owners')) {
            return $this->forbidden('Only an owner can change an owner, or make someone an owner.');
        }
        $losingOwner = $admin->role === 'owner' && $admin->is_active && ((isset($d['role']) && $d['role'] !== 'owner') || (isset($d['is_active']) && ! $d['is_active']));
        if ($losingOwner && $this->activeOwners() <= 1) {
            return $this->forbidden('There must always be at least one active owner.');
        }

        $before = $admin->only(['name', 'role', 'is_active']);
        $admin->fill($d);
        if ($admin->isDirty(['role', 'is_active'])) {
            $admin->session_version++;
        }
        $admin->save();
        Audit::log('team.updated', 'admin', $admin->id, ['before' => $before, 'after' => $admin->only(['name', 'role', 'is_active'])]);

        return response()->json(['message' => 'Saved.', 'item' => $admin->toPanel()]);
    }

    /** Sets a temporary password (they must change it), signs them out everywhere, and switches two-step sign-in off if asked. */
    public function resetPassword(Request $request, int $id): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $admin = Admin::findOrFail($id);
        if ($admin->id === $me->id) {
            return $this->forbidden('Change your own password under Security.');
        }
        if ($admin->role === 'owner' && ! $me->allows('team.owners')) {
            return $this->forbidden("Only an owner can reset an owner's password.");
        }
        $d = $request->validate([
            'password' => ['required', 'string', 'max:200', AdminAuthController::passwordRule()],
            'reset_two_factor' => ['sometimes', 'boolean'],
        ], [], ['password' => 'temporary password']);
        $admin->forceFill(['password' => $d['password'], 'must_change_password' => true]);
        if (! empty($d['reset_two_factor'])) {
            $admin->forceFill(['two_factor_secret' => null, 'two_factor_recovery_codes' => null, 'two_factor_enabled_at' => null, 'two_factor_last_step' => null]);
        }
        $admin->session_version++;
        $admin->save();
        Audit::log('team.password_reset', 'admin', $admin->id, ['two_factor_reset' => ! empty($d['reset_two_factor'])]);

        return response()->json(['message' => "Done. {$admin->name} will choose a new password when they next sign in.", 'item' => $admin->toPanel()]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        /** @var Admin $me */
        $me = $request->user();
        $admin = Admin::findOrFail($id);
        if ($admin->id === $me->id) {
            return $this->forbidden("You can't remove your own account.");
        }
        if ($admin->role === 'owner' && (! $me->allows('team.owners') || $this->activeOwners() <= 1)) {
            return $this->forbidden($me->allows('team.owners') ? 'There must always be at least one active owner.' : 'Only an owner can remove an owner.');
        }
        Audit::log('team.deleted', 'admin', $admin->id, ['email' => $admin->email, 'role' => $admin->role]);
        $admin->delete();

        return response()->json(['message' => 'Removed.']);
    }

    private function activeOwners(): int
    {
        return Admin::where('role', 'owner')->where('is_active', true)->count();
    }

    private function forbidden(string $message): JsonResponse
    {
        return response()->json(['message' => $message, 'code' => 'forbidden'], 403);
    }
}
