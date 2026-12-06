<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Admin extends Authenticatable
{
    use PlainDates;

    protected $fillable = ['email', 'name', 'role', 'is_active', 'password', 'must_change_password', 'last_login_at', 'last_login_ip', 'password_changed_at'];

    protected $hidden = ['password', 'remember_token', 'two_factor_secret', 'two_factor_recovery_codes', 'two_factor_last_step', 'session_version'];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'is_active' => 'boolean',
            'must_change_password' => 'boolean',
            'session_version' => 'integer',
            'two_factor_secret' => 'encrypted',
            'two_factor_recovery_codes' => 'encrypted:array',
            'two_factor_enabled_at' => 'datetime',
            'two_factor_last_step' => 'integer',
            'last_login_at' => 'datetime',
            'password_changed_at' => 'datetime',
        ];
    }

    public static function roles(): array
    {
        return config('meriity.roles');
    }

    /** Every permission this role grants, written out (so the admin panel can show and hide things). */
    public function permissions(): array
    {
        $all = ['applications.cv', 'team.manage', 'team.owners', 'activity.view'];
        foreach (config('meriity.inboxes') as $inbox) {
            foreach (['view', 'edit', 'delete', 'export'] as $act) {
                $all[] = "$inbox.$act";
            }
        }

        return array_values(array_filter($all, fn ($p) => $this->allows($p)));
    }

    public function allows(string $permission): bool
    {
        if (! $this->is_active) {
            return false;
        }
        foreach (self::roles()[$this->role]['can'] ?? [] as $pattern) {
            if ($pattern === '*' || fnmatch($pattern, $permission)) {
                return true;
            }
        }

        return false;
    }

    public function hasTwoFactor(): bool
    {
        return $this->two_factor_enabled_at !== null && filled($this->two_factor_secret);
    }

    /** What the admin panel is told about an account. */
    public function toPanel(): array
    {
        return [
            'id' => $this->id,
            'email' => $this->email,
            'name' => $this->name,
            'role' => $this->role,
            'is_active' => $this->is_active,
            'two_factor' => $this->hasTwoFactor(),
            'must_change_password' => $this->must_change_password,
            'last_login_at' => $this->last_login_at?->format('Y-m-d H:i:s'),
            'last_login_ip' => $this->last_login_ip,
            'password_changed_at' => $this->password_changed_at?->format('Y-m-d H:i:s'),
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
        ];
    }
}
