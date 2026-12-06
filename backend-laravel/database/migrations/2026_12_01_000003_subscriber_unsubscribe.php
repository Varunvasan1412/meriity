<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Growth Notes unsubscribes (1 Dec): when someone left, and why (if they said). Status "unsubscribed" already existed;
 * these record the moment and the reason so the team can see who unsubscribes.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('subscribers', function (Blueprint $table) {
            $table->timestamp('unsubscribed_at')->nullable()->after('status');
            $table->string('unsubscribe_reason', 300)->nullable()->after('unsubscribed_at');
        });
        // Anyone already marked unsubscribed by hand: date it from their last change.
        DB::table('subscribers')->where('status', 'unsubscribed')->update(['unsubscribed_at' => DB::raw('updated_at')]);
    }

    public function down(): void
    {
        Schema::table('subscribers', function (Blueprint $table) {
            $table->dropColumn(['unsubscribed_at', 'unsubscribe_reason']);
        });
    }
};
