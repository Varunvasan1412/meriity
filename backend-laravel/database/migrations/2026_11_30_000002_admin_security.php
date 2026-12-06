<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Admin security (30 Nov): roles, account status, two-step sign-in, forced password change, session revocation,
 * and an activity log of everything admins do.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('admins', function (Blueprint $table) {
            $table->string('role', 20)->default('viewer')->after('name');
            $table->boolean('is_active')->default(true)->after('role');
            $table->boolean('must_change_password')->default(false)->after('password');
            $table->unsignedInteger('session_version')->default(1)->after('must_change_password');
            $table->text('two_factor_secret')->nullable()->after('session_version');           // encrypted
            $table->text('two_factor_recovery_codes')->nullable()->after('two_factor_secret'); // encrypted, hashed codes
            $table->timestamp('two_factor_enabled_at')->nullable()->after('two_factor_recovery_codes');
            $table->unsignedBigInteger('two_factor_last_step')->nullable()->after('two_factor_enabled_at');
            $table->string('last_login_ip', 45)->nullable()->after('last_login_at');
            $table->timestamp('password_changed_at')->nullable()->after('last_login_ip');
        });

        // Whoever set the panel up becomes the owner.
        $first = DB::table('admins')->orderBy('id')->value('id');
        if ($first) {
            DB::table('admins')->where('id', $first)->update(['role' => 'owner']);
            DB::table('admins')->where('id', '<>', $first)->update(['role' => 'admin']);
        }

        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('admin_id')->nullable()->constrained('admins')->nullOnDelete();
            $table->string('action', 60);
            $table->string('subject_type', 40)->nullable();
            $table->unsignedBigInteger('subject_id')->nullable();
            $table->text('details')->nullable(); // JSON
            $table->string('ip', 45)->nullable();
            $table->string('user_agent', 200)->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index(['admin_id', 'created_at']);
            $table->index(['action', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
        Schema::table('admins', function (Blueprint $table) {
            $table->dropColumn(['role', 'is_active', 'must_change_password', 'session_version', 'two_factor_secret', 'two_factor_recovery_codes',
                'two_factor_enabled_at', 'two_factor_last_step', 'last_login_ip', 'password_changed_at']);
        });
    }
};
