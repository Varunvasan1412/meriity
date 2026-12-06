<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Download;
use App\Models\Enquiry;
use App\Models\Subscriber;
use App\Support\Audit;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

/** The website's forms: contact, Growth Notes, guide downloads and Careers. */
class FormController extends Controller
{
    public function health(): JsonResponse
    {
        try {
            DB::select('SELECT 1');
            $db = 'up';
        } catch (Throwable) {
            $db = 'down';
        }

        return response()->json(['status' => 'ok', 'version' => '2.0.0-laravel', 'db' => $db]);
    }

    /** Book a Growth Call / contact panel. */
    public function contact(Request $request): JsonResponse
    {
        $d = $request->validate([
            'name' => self::nameRule(),
            'email' => self::emailRule(),
            'phone' => self::phoneRule(),
            'company' => ['nullable', 'string', 'max:120'],
            'website' => ['nullable', 'string', 'max:200', 'regex:'.self::SITE],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
            'source' => ['nullable', 'string', 'max:120'],
            'meta' => ['nullable', 'array', 'max:20'],
            'meta.*' => ['nullable', 'string', 'max:500'],
        ], self::messages(), ['company' => 'business name']);

        $enquiry = Enquiry::create([
            ...collect($d)->except('meta')->all(),
            'email' => Str::lower($d['email']),
            'meta' => $this->meta($d['meta'] ?? null),
            'page' => $this->page($request),
            'status' => 'new',
        ]);

        return response()->json(['id' => $enquiry->id, 'message' => 'Thanks! We will get back to you soon.'], 201);
    }

    /** Growth Notes sign-up. */
    public function newsletter(Request $request): JsonResponse
    {
        $d = $request->validate([
            'email' => self::emailRule(),
            // 'firstName' => ['nullable', 'string', 'max:60', 'regex:'.self::NAME], (optional before 1 Dec)
            'firstName' => ['required', 'string', 'max:60', 'regex:'.self::NAME],
            'source' => ['nullable', 'string', 'max:120'],
        ], self::messages() + ['firstName.required' => 'Please enter your first name.'], ['firstName' => 'first name']);
        $this->subscribe($d['email'], $d['firstName'] ?? null, $d['source'] ?? 'Growth Notes', $this->page($request));

        return response()->json(['message' => "You're subscribed. Look out for the next Growth Notes."], 201);
    }

    /** Guides & Playbooks download request (and a Growth Notes sign-up when that box is ticked). */
    public function download(Request $request): JsonResponse
    {
        $d = $request->validate([
            'name' => ['required', 'string', 'min:1', 'max:60', 'regex:'.self::NAME],
            'email' => self::emailRule(),
            'company' => ['nullable', 'string', 'max:120'],
            'resource' => ['required', 'string', 'max:200'],
            'subscribe' => ['nullable', 'boolean'],
        ], self::messages(), ['name' => 'first name', 'company' => 'business name', 'resource' => 'guide']);

        $page = $this->page($request);
        $sub = (bool) ($d['subscribe'] ?? false);
        Download::create([
            'name' => $d['name'],
            'email' => Str::lower($d['email']),
            'company' => $d['company'] ?? null,
            'resource' => $d['resource'],
            'subscribed' => $sub,
            'page' => $page,
            'status' => 'new',
        ]);
        if ($sub) {
            $this->subscribe($d['email'], $d['name'], 'Guide download', $page);
        }

        return response()->json(['message' => "Thanks! We'll send it to your inbox shortly."], 201);
    }

    /** Careers: an application for a role (CV required) or a talent network introduction (CV optional). */
    public function application(Request $request): JsonResponse
    {
        // 30 Nov (late): the "are you human?" check, before anything else is looked at or the CV is stored.
        if ($fail = $this->turnstile($request)) {
            return $fail;
        }
        $max = (int) config('meriity.cv_max_mb', 8) * 1024; // KB
        $d = $request->validate([
            'kind' => ['nullable', 'in:application,talent'],
            'role' => ['nullable', 'string', 'max:160'],
            'name' => self::nameRule(),
            'email' => self::emailRule(),
            'phone' => self::phoneRule(),
            'location' => ['nullable', 'string', 'max:80'],
            'area' => ['nullable', 'string', 'max:80'],
            'linkedin' => ['nullable', 'string', 'max:300', function ($attr, $value, $fail) {
                $url = preg_match('~^https?://~i', (string) $value) ? (string) $value : 'https://'.$value;
                $host = strtolower((string) parse_url($url, PHP_URL_HOST));
                if (! filter_var($url, FILTER_VALIDATE_URL) || ! ($host === 'linkedin.com' || str_ends_with($host, '.linkedin.com'))) {
                    $fail('Please paste the link to your LinkedIn profile (linkedin.com/in/…).');
                }
            }],
            'note' => ['nullable', 'string', 'max:2000'],
            'cv' => [$request->input('kind') === 'talent' ? 'nullable' : 'required', 'file', 'mimes:pdf,doc,docx', "max:$max"],
        ], [
            ...self::messages(),
            'cv.required' => 'Please attach your CV (PDF or Word).',
            'cv.mimes' => 'Please upload a PDF or Word file (.pdf, .doc, .docx).',
            'cv.max' => 'Please keep your CV under '.config('meriity.cv_max_mb', 8).' MB.',
        ], ['cv' => 'CV']);

        $kind = $d['kind'] ?? 'application';
        $linkedin = $d['linkedin'] ?? null;
        if ($linkedin && ! preg_match('~^https?://~i', $linkedin)) {
            $linkedin = 'https://'.$linkedin;
        }

        $cv = [];
        if ($file = $request->file('cv')) {
            // Random file name on the private disk (storage/app/private/cvs), never inside the website.
            $cv = [
                'cv_file' => $file->store('cvs', 'local'),
                'cv_name' => Str::limit(preg_replace('/[^\w .()-]/u', '_', $file->getClientOriginalName()) ?: 'cv', 200, ''),
                'cv_size' => $file->getSize(),
            ];
        }

        $app = Application::create([
            'kind' => $kind,
            'role' => $kind === 'talent' ? ($d['role'] ?? 'Talent network') : ($d['role'] ?? null),
            'name' => $d['name'],
            'email' => Str::lower($d['email']),
            'phone' => $d['phone'] ?? null,
            'location' => $d['location'] ?? null,
            'area' => $d['area'] ?? null,
            'linkedin' => $linkedin,
            'note' => $d['note'] ?? null,
            ...$cv,
            'page' => $this->page($request),
            'status' => 'new',
        ]);

        return response()->json(['id' => $app->id, 'message' => 'Thanks! Your details are with our team.'], 201);
    }

    /* ---------- shared field rules (the website checks the same ones before sending) ---------- */

    private const NAME = '/^[\pL\pM][\pL\pM\'’ .-]*$/u';
    private const PHONE = '/^\+?[0-9 ()-]{6,24}$/';
    private const SITE = '~^(https?://)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d+)?(/\S*)?$~i';

    private static function nameRule(bool $required = true): array
    {
        return [$required ? 'required' : 'nullable', 'string', 'min:2', 'max:80', 'regex:'.self::NAME];
    }

    private static function emailRule(): array
    {
        return ['required', 'string', 'max:190', 'email:rfc,filter'];
    }

    private static function phoneRule(): array
    {
        return ['nullable', 'string', 'max:25', 'regex:'.self::PHONE, function ($attr, $value, $fail) {
            $value = trim((string) $value);
            $digits = strlen(preg_replace('/\D/', '', $value) ?? '');
            // Local numbers are 10 digits (0400 123 456); with a country code (+61…) up to 15.
            $max = str_starts_with($value, '+') ? 15 : 10;
            if ($digits < 8 || $digits > $max) {
                $fail('Please enter a valid phone number, like 0400 123 456 or +61 3 9111 5776.');
            }
        }];
    }

    private static function messages(): array
    {
        return [
            'name.regex' => 'Please use letters only (spaces, hyphens and apostrophes are fine).',
            'firstName.regex' => 'Please use letters only.',
            'email.email' => 'Please enter a valid email address, like name@business.com.au.',
            'phone.regex' => 'Please enter a valid phone number.',
            'website.regex' => 'Please enter a website address, like yourbusiness.com.au.',
            'linkedin.url' => 'Please paste the full link to your LinkedIn profile.',
            'message.min' => 'Please tell us a little more (at least 10 characters).',
        ];
    }

    /* ---------- Growth Notes unsubscribe (the /unsubscribe page on the website) ---------- */

    /** Who the link is for, so the page can say "Unsubscribe jane@… ?". The code must match the email. */
    public function unsubscribeCheck(Request $request): JsonResponse
    {
        $row = $this->subscriberFromLink($request);
        if (! $row) {
            return response()->json(['message' => "This unsubscribe link isn't valid. Please use the link from your latest Growth Notes email, or email info@meriity.com."], 404);
        }

        return response()->json(['email' => $row->email, 'name' => $row->first_name, 'unsubscribed' => $row->status === 'unsubscribed']);
    }

    public function unsubscribe(Request $request): JsonResponse
    {
        $d = $request->validate(['reason' => ['nullable', 'string', 'max:300']]);
        $row = $this->subscriberFromLink($request);
        if (! $row) {
            return response()->json(['message' => "This unsubscribe link isn't valid. Please use the link from your latest Growth Notes email, or email info@meriity.com."], 404);
        }
        if ($row->status !== 'unsubscribed') {
            $reason = trim(strip_tags((string) ($d['reason'] ?? ''))) ?: null;
            $row->update(['status' => 'unsubscribed', 'unsubscribed_at' => now(), 'unsubscribe_reason' => $reason]);
            Audit::log('subscriber.unsubscribed', 'subscribers', $row->id, ['email' => $row->email, 'reason' => $reason]);
        }

        return response()->json(['message' => "You've been unsubscribed from Growth Notes. Sorry to see you go."]);
    }

    private function subscriberFromLink(Request $request): ?Subscriber
    {
        $email = Str::lower(trim((string) $request->input('e', '')));
        $token = (string) $request->input('t', '');
        if ($email === '' || strlen($email) > 190 || ! hash_equals(Subscriber::token($email), $token)) {
            return null;
        }

        return Subscriber::where('email', $email)->first();
    }

    /* ---------- Cloudflare Turnstile ---------- */

    /**
     * Checks the Turnstile token the Careers forms send (field "cf-turnstile-response") with Cloudflare.
     * Off until TURNSTILE_SECRET_KEY is set in .env. Returns a 422 response when the check fails, null when it passes.
     * If Cloudflare itself can't be reached the application is let through (and logged) rather than lost;
     * the honeypot and rate limit still apply.
     */
    private function turnstile(Request $request): ?JsonResponse
    {
        $secret = (string) config('meriity.turnstile_secret');
        if ($secret === '') {
            return null;
        }
        $token = (string) $request->input('cf-turnstile-response', '');
        $fail = fn (string $msg) => response()->json([
            'message' => $msg,
            'errors' => ['cf-turnstile-response' => [$msg]],
        ], 422);
        if ($token === '' || strlen($token) > 2048) {
            return $fail('Please complete the check above the button, then send again.');
        }
        try {
            $r = Http::asForm()->timeout(8)->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
                'secret' => $secret,
                'response' => $token,
                'remoteip' => $request->ip(),
            ]);
            if (! $r->successful()) {
                Log::warning('Turnstile verify HTTP '.$r->status());

                return null;
            }
            if (! $r->json('success')) {
                return $fail('The check didn\'t go through. Please tick it again, then send.');
            }
        } catch (Throwable $e) {
            Log::warning('Turnstile unreachable: '.$e->getMessage());
        }

        return null;
    }

    /* ---------- helpers ---------- */

    private function subscribe(string $email, ?string $first, ?string $source, ?string $page): void
    {
        $email = Str::lower($email);
        $row = Subscriber::where('email', $email)->first();
        if ($row) {
            // Signing up again after unsubscribing clears the unsubscribe.
            $row->update(['status' => 'subscribed', 'first_name' => $first ?: $row->first_name, 'unsubscribed_at' => null, 'unsubscribe_reason' => null]);

            return;
        }
        Subscriber::create(['email' => $email, 'first_name' => $first, 'source' => $source, 'page' => $page, 'status' => 'subscribed']);
    }

    /** Where the form was sent from: the "page" field, else the referring page's path. */
    private function page(Request $request): ?string
    {
        $p = trim((string) $request->input('page', ''));
        if ($p === '' && $request->headers->get('referer')) {
            $p = (string) parse_url($request->headers->get('referer'), PHP_URL_PATH);
        }

        return $p === '' ? null : Str::limit($p, 300, '');
    }

    /** Extra form answers as a small JSON object (labels cleaned, values trimmed). */
    private function meta(?array $meta): ?string
    {
        if (! $meta) {
            return null;
        }
        $clean = [];
        foreach (array_slice($meta, 0, 20, true) as $k => $v) {
            $k = Str::limit(preg_replace('/[^\w .:\/-]/u', '', (string) $k) ?? '', 60, '');
            $v = trim((string) $v);
            if ($k !== '' && $v !== '') {
                $clean[$k] = Str::limit($v, 1000, '');
            }
        }

        return $clean ? json_encode($clean, JSON_UNESCAPED_UNICODE) : null;
    }
}
