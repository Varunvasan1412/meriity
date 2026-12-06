<?php

namespace App\Support;

use App\Models\ActivityLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Throwable;

/** Writes one line to the activity log. Never breaks the request it records. */
class Audit
{
    public static function log(string $action, ?string $subjectType = null, ?int $subjectId = null, array $details = [], ?int $adminId = null): void
    {
        try {
            $request = request();
            ActivityLog::create([
                'admin_id' => $adminId ?? Auth::guard('web')->id(),
                'action' => $action,
                'subject_type' => $subjectType,
                'subject_id' => $subjectId,
                'details' => $details ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
                'ip' => $request->ip(),
                'user_agent' => Str::limit((string) $request->userAgent(), 200, ''),
            ]);
        } catch (Throwable $e) {
            report($e);
        }
    }
}
