<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Download;
use App\Models\Enquiry;
use App\Models\Subscriber;
use App\Support\Audit;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** The four inboxes: list, search, filter, detail, status and notes, delete, CSV export, CV download. */
class AdminController extends Controller
{
    /** Per inbox: model, searchable columns, the extra filter(s) and the CSV columns. */
    private const INBOXES = [
        'enquiries' => [
            'model' => Enquiry::class,
            'search' => ['name', 'email', 'company', 'message', 'phone'],
            'filters' => ['source'],
            'notes' => true,
            'csv' => ['id', 'created_at', 'status', 'name', 'email', 'phone', 'company', 'website', 'source', 'page', 'message', 'meta', 'admin_note'],
        ],
        'applications' => [
            'model' => Application::class,
            'search' => ['name', 'email', 'role', 'location', 'note'],
            'filters' => ['kind', 'role'],
            'notes' => true,
            'csv' => ['id', 'created_at', 'status', 'kind', 'role', 'name', 'email', 'phone', 'location', 'area', 'linkedin', 'cv_name', 'note', 'admin_note'],
        ],
        'subscribers' => [
            'model' => Subscriber::class,
            'search' => ['email', 'first_name'],
            'filters' => ['source'],
            'notes' => false,
            // 'csv' => ['id', 'created_at', 'status', 'email', 'first_name', 'source', 'page'], (before 1 Dec)
            'csv' => ['id', 'created_at', 'first_name', 'email', 'unsubscribed', 'unsubscribed_at', 'unsubscribe_reason', 'source', 'page', 'unsubscribe_url'],
        ],
        'downloads' => [
            'model' => Download::class,
            'search' => ['name', 'email', 'company', 'resource'],
            'filters' => ['resource'],
            'notes' => false,
            'csv' => ['id', 'created_at', 'status', 'resource', 'name', 'email', 'company', 'subscribed', 'page'],
        ],
    ];

    /** Dashboard numbers, only for the inboxes this admin's role can see. Includes the last 14 days, day by day. */
    public function stats(Request $request): JsonResponse
    {
        /** @var \App\Models\Admin $me */
        $me = $request->user();
        $week = now()->subDays(7);
        $from = now()->subDays(13)->startOfDay();
        $days = collect(range(13, 0))->map(fn ($n) => now()->subDays($n)->format('Y-m-d'));
        $series = function (string $model, array $where = []) use ($from, $days) {
            $q = $model::query()->where('created_at', '>=', $from);
            foreach ($where as [$col, $op, $val]) {
                $q->where($col, $op, $val);
            }
            $rows = $q->selectRaw('DATE(created_at) as d, COUNT(*) as n')->groupBy('d')->pluck('n', 'd');

            return $days->map(fn ($d) => (int) ($rows[$d] ?? 0))->values();
        };
        $byStatus = fn (string $model) => $model::query()->selectRaw('status, COUNT(*) as n')->groupBy('status')->pluck('n', 'status');

        $out = ['days' => $days->values(), 'recent' => []];
        if ($me->allows('enquiries.view')) {
            $out['enquiries'] = [
                'new' => Enquiry::where('status', 'new')->count(),
                'week' => Enquiry::where('created_at', '>', $week)->where('status', '<>', 'spam')->count(),
                'total' => Enquiry::where('status', '<>', 'spam')->count(),
                'series' => $series(Enquiry::class, [['status', '<>', 'spam']]),
                'byStatus' => $byStatus(Enquiry::class),
                'bySource' => Enquiry::where('status', '<>', 'spam')->selectRaw('source, COUNT(*) as n')->groupBy('source')->orderByDesc('n')->limit(6)->pluck('n', 'source'),
            ];
            $out['recent']['enquiries'] = Enquiry::where('status', '<>', 'spam')->latest('id')->limit(5)->get(['id', 'name', 'email', 'company', 'source', 'status', 'created_at']);
        }
        if ($me->allows('applications.view')) {
            $out['applications'] = [
                'new' => Application::where('status', 'new')->count(),
                'week' => Application::where('created_at', '>', $week)->count(),
                'total' => Application::count(),
                'series' => $series(Application::class),
                'byStatus' => $byStatus(Application::class),
            ];
            $out['recent']['applications'] = Application::latest('id')->limit(5)->get(['id', 'kind', 'role', 'name', 'email', 'status', 'created_at']);
        }
        if ($me->allows('subscribers.view')) {
            $out['subscribers'] = [
                'week' => Subscriber::where('created_at', '>', $week)->where('status', 'subscribed')->count(),
                'total' => Subscriber::where('status', 'subscribed')->count(),
                'left' => Subscriber::where('status', 'unsubscribed')->count(),
                'series' => $series(Subscriber::class, [['status', '=', 'subscribed']]),
            ];
        }
        if ($me->allows('downloads.view')) {
            $out['downloads'] = [
                'new' => Download::where('status', 'new')->count(),
                'week' => Download::where('created_at', '>', $week)->count(),
                'total' => Download::count(),
                'series' => $series(Download::class),
            ];
        }

        return response()->json($out);
    }

    /** Values for the filter menus, plus the statuses. */
    public function facets(string $inbox): JsonResponse
    {
        $cfg = self::INBOXES[$inbox];
        $filters = [];
        foreach ($cfg['filters'] as $f) {
            $filters[$f] = $cfg['model']::query()->whereNotNull($f)->where($f, '<>', '')->distinct()->orderBy($f)->pluck($f)->values();
        }

        return response()->json(['statuses' => $cfg['model']::STATUSES, 'filters' => $filters]);
    }

    public function index(Request $request, string $inbox): JsonResponse
    {
        $per = min(100, max(5, (int) $request->query('per', 25)));
        $page = max(1, (int) $request->query('page', 1));
        $query = $this->filtered($request, $inbox);
        $total = (clone $query)->count();
        $items = $query->orderByDesc('id')->forPage($page, $per)->get();

        return response()->json(['items' => $items, 'total' => $total, 'page' => $page, 'per' => $per]);
    }

    public function export(Request $request, string $inbox): StreamedResponse
    {
        $cols = self::INBOXES[$inbox]['csv'];
        $query = $this->filtered($request, $inbox)->orderByDesc('id');
        Audit::log('export', $inbox, null, array_filter($request->only(['q', 'status', 'source', 'role', 'kind', 'resource'])));

        return response()->streamDownload(function () use ($query, $cols) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // so Excel reads UTF-8
            fputcsv($out, $cols);
            foreach ($query->cursor() as $row) {
                $line = [];
                foreach ($cols as $c) {
                    $v = match ($c) {
                        'unsubscribed' => $row->getAttribute('status') === 'unsubscribed' ? 'Yes' : 'No',
                        'unsubscribe_url' => $row->getAttribute('unsubscribe_url'),
                        default => $row->getAttributes()[$c] ?? '',
                    };
                    // Neutralise spreadsheet formulas in what visitors typed.
                    if (is_string($v) && $v !== '' && strpbrk($v[0], '=+-@') !== false) {
                        $v = "'".$v;
                    }
                    $line[] = $v;
                }
                fputcsv($out, $line);
            }
            fclose($out);
        }, "meriity-$inbox-".now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=utf-8', 'Cache-Control' => 'no-store']);
    }

    public function show(string $inbox, int $id): JsonResponse
    {
        return response()->json(['item' => $this->find($inbox, $id)]);
    }

    public function update(Request $request, string $inbox, int $id): JsonResponse
    {
        $cfg = self::INBOXES[$inbox];
        $row = $this->find($inbox, $id);
        $rules = ['status' => ['sometimes', 'in:'.implode(',', $cfg['model']::STATUSES)]];
        if ($cfg['notes']) {
            $rules['admin_note'] = ['sometimes', 'nullable', 'string', 'max:5000'];
        }
        $d = $request->validate($rules, ['status.in' => 'Invalid status.']);
        if (! $d) {
            return response()->json(['message' => 'Nothing to change.'], 422);
        }
        if (array_key_exists('admin_note', $d)) {
            $d['admin_note'] = trim((string) $d['admin_note']) ?: null;
        }
        $before = $row->only(array_keys($d));
        // Subscribers marked unsubscribed (or back) by hand get the same date as one who used the link.
        if ($row instanceof Subscriber && isset($d['status']) && $d['status'] !== $row->status) {
            $d['unsubscribed_at'] = $d['status'] === 'unsubscribed' ? now() : null;
            if ($d['status'] === 'subscribed') {
                $d['unsubscribe_reason'] = null;
            }
        }
        $row->update($d);
        Audit::log('record.updated', $inbox, $row->getKey(), ['before' => $before, 'after' => $row->only(array_keys($d))]);

        return response()->json(['item' => $row->fresh()]);
    }

    public function destroy(string $inbox, int $id): JsonResponse
    {
        $row = $this->find($inbox, $id);
        if ($row instanceof Application && $row->cv_file) {
            Storage::disk('local')->delete($row->cv_file);
        }
        Audit::log('record.deleted', $inbox, $row->getKey(), ['name' => $row->getAttribute('name') ?? $row->getAttribute('email'), 'email' => $row->getAttribute('email')]);
        $row->delete();

        return response()->json(['message' => 'Deleted.']);
    }

    /** The applicant's CV: ?inline=1 opens a PDF in the browser, otherwise it downloads. */
    public function cv(Request $request, int $id): Response
    {
        $app = Application::findOrFail($id);
        if (! $app->cv_file || ! Storage::disk('local')->exists($app->cv_file)) {
            return response()->json(['message' => 'No CV on this application.'], 404);
        }
        $name = str_replace(['"', "\r", "\n"], '', $app->cv_name ?: basename($app->cv_file));
        $inline = $request->query('inline') === '1' && str_ends_with(strtolower($app->cv_file), '.pdf');
        Audit::log('cv.viewed', 'applications', $app->id, ['name' => $app->name]);

        return Storage::disk('local')->response($app->cv_file, $name, [
            'Cache-Control' => 'private, no-store',
            'X-Content-Type-Options' => 'nosniff',
        ], $inline ? 'inline' : 'attachment');
    }

    /* ---------- helpers ---------- */

    private function find(string $inbox, int $id): Model
    {
        return self::INBOXES[$inbox]['model']::findOrFail($id);
    }

    /** ?q= search, ?status= and the inbox's own filters. Spam stays out of "All" unless asked for. */
    private function filtered(Request $request, string $inbox): Builder
    {
        $cfg = self::INBOXES[$inbox];
        $query = $cfg['model']::query();

        $q = trim((string) $request->query('q', ''));
        if ($q !== '') {
            $like = '%'.addcslashes($q, '%_\\').'%';
            $query->where(function (Builder $w) use ($cfg, $like) {
                foreach ($cfg['search'] as $col) {
                    $w->orWhere($col, 'like', $like);
                }
            });
        }

        $status = (string) $request->query('status', '');
        if ($status !== '' && in_array($status, $cfg['model']::STATUSES, true)) {
            $query->where('status', $status);
        } elseif ($status === '' && in_array('spam', $cfg['model']::STATUSES, true)) {
            $query->where('status', '<>', 'spam');
        }

        foreach ($cfg['filters'] as $f) {
            $v = (string) $request->query($f, '');
            if ($v !== '') {
                $query->where($f, $v);
            }
        }

        return $query;
    }
}
