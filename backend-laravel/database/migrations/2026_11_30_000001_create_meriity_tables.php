<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Book a Growth Call / contact panel on every page.
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('company', 160)->nullable();
            $table->string('website', 300)->nullable();
            $table->text('message')->nullable();
            $table->string('source', 120)->nullable();
            $table->string('page', 300)->nullable();
            $table->text('meta')->nullable(); // extra answers (Growth Score, selected stage…) as JSON
            $table->string('status', 20)->default('new');
            $table->text('admin_note')->nullable();
            $table->timestamps();
            $table->index(['status', 'created_at']);
        });

        // Careers: role applications and the talent network.
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->string('kind', 20)->default('application');
            $table->string('role', 160)->nullable();
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('location', 120)->nullable();
            $table->string('area', 120)->nullable();
            $table->string('linkedin', 300)->nullable();
            $table->text('note')->nullable();
            $table->string('cv_file', 160)->nullable(); // path on the private disk, e.g. cvs/abc.pdf
            $table->string('cv_name', 200)->nullable();
            $table->unsignedInteger('cv_size')->nullable();
            $table->string('page', 300)->nullable();
            $table->string('status', 20)->default('new');
            $table->text('admin_note')->nullable();
            $table->timestamps();
            $table->index(['status', 'created_at']);
        });

        // Growth Notes newsletter.
        Schema::create('subscribers', function (Blueprint $table) {
            $table->id();
            $table->string('email', 190)->unique();
            $table->string('first_name', 80)->nullable();
            $table->string('source', 120)->nullable();
            $table->string('page', 300)->nullable();
            $table->string('status', 20)->default('subscribed');
            $table->timestamps();
        });

        // Guides & Playbooks download requests.
        Schema::create('downloads', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('company', 160)->nullable();
            $table->string('resource', 200);
            $table->boolean('subscribed')->default(false);
            $table->string('page', 300)->nullable();
            $table->string('status', 20)->default('new');
            $table->timestamps();
            $table->index('created_at');
        });

        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('email', 190)->unique();
            $table->string('name', 120);
            $table->string('password');
            $table->rememberToken();
            $table->timestamp('last_login_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('admins');
        Schema::dropIfExists('downloads');
        Schema::dropIfExists('subscribers');
        Schema::dropIfExists('applications');
        Schema::dropIfExists('enquiries');
    }
};
