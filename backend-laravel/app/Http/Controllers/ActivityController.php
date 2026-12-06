<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** The activity log: sign-ins (and failed ones), team changes, status changes, deletions, exports, CV downloads. */
class ActivityController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $per = min(100, max(10, (int) $request->query('per', 50)));
        $page = max(1, (int) $request->query('page', 1));
        $q = ActivityLog::query()->with('admin:id,name,email');
        if ($a = $request->query('admin')) {
            $q->where('admin_id', (int) $a);
        }
        if ($group = (string) $request->query('group', '')) {
            // "auth" matches auth.login, auth.logout…; "export" (logged without a dot) matches itself.
            $q->where(fn ($w) => $w->where('action', $group)->orWhere('action', 'like', addcslashes($group, '%_\\').'.%'));
        }
        $total = (clone $q)->count();
        $items = $q->orderByDesc('id')->forPage($page, $per)->get()->map(fn (ActivityLog $l) => [
            'id' => $l->id,
            'action' => $l->action,
            'subject_type' => $l->subject_type,
            'subject_id' => $l->subject_id,
            'details' => $l->details ? json_decode($l->details, true) : null,
            'ip' => $l->ip,
            'user_agent' => $l->user_agent,
            'created_at' => $l->created_at?->format('Y-m-d H:i:s'),
            'admin' => $l->admin ? ['id' => $l->admin->id, 'name' => $l->admin->name, 'email' => $l->admin->email] : null,
        ]);

        return response()->json(['items' => $items, 'total' => $total, 'page' => $page, 'per' => $per]);
    }
}
