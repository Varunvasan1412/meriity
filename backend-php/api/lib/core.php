<?php
/* Meriity API: shared helpers (config, database, JSON in/out, validation, rate limits, admin sessions). */

declare(strict_types=1);

const API_VERSION = '1.0.0';

/* ---------- config ---------- */

function config(): array
{
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    $candidates = [
        dirname(__DIR__, 3) . '/meriity-config.php', // one level above public_html (preferred)
        dirname(__DIR__) . '/config.php',            // api/config.php
    ];
    if ($env = getenv('MERIITY_CONFIG')) array_unshift($candidates, $env);
    foreach ($candidates as $file) {
        if (is_file($file)) {
            $cfg = require $file;
            return $cfg;
        }
    }
    fail(503, 'The API is not configured yet (no meriity-config.php).');
}

function storage_dir(): string
{
    static $dir = null;
    if ($dir !== null) return $dir;
    $want = config()['storage_dir'] ?? null;
    $options = $want ? [$want] : [dirname(__DIR__, 3) . '/meriity-storage', dirname(__DIR__) . '/storage'];
    foreach ($options as $d) {
        if (!is_dir($d)) @mkdir($d, 0750, true);
        if (is_dir($d) && is_writable($d)) {
            if (!is_dir("$d/cvs")) @mkdir("$d/cvs", 0750, true);
            if (!is_file("$d/.htaccess")) @file_put_contents("$d/.htaccess", "Require all denied\nDeny from all\n");
            return $dir = $d;
        }
    }
    fail(500, 'No writable storage folder for uploads.');
}

/* ---------- database ---------- */

function db(): PDO
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = config()['db'];
    try {
        if (($c['driver'] ?? 'mysql') === 'sqlite') {
            $pdo = new PDO('sqlite:' . $c['sqlite_path']);
            $pdo->exec('PRAGMA foreign_keys = ON');
        } else {
            $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['host'], $c['port'] ?? 3306, $c['name']);
            $pdo = new PDO($dsn, $c['user'], $c['password']);
        }
    } catch (PDOException $e) {
        error_log('[meriity-api] DB connect failed: ' . $e->getMessage());
        fail(503, 'The database is not reachable right now.');
    }
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
    return $pdo;
}

function is_sqlite(): bool
{
    return (config()['db']['driver'] ?? 'mysql') === 'sqlite';
}

function q(string $sql, array $params = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($params);
    return $st;
}

function now(): string
{
    return gmdate('Y-m-d H:i:s');
}

/* ---------- HTTP ---------- */

function send_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '') return;
    $allowed = config()['cors_origins'] ?? [];
    if (in_array($origin, $allowed, true)) {
        header("Access-Control-Allow-Origin: $origin");
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
        header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
        header('Vary: Origin');
    }
}

function json_out(int $status, array $data): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function ok(array $data = [], int $status = 200): never
{
    json_out($status, $data);
}

function fail(int $status, string $message, array $errors = []): never
{
    $body = ['message' => $message];
    if ($errors) $body['errors'] = $errors;
    json_out($status, $body);
}

/** Request body: JSON, or form fields for multipart uploads. */
function body(): array
{
    static $b = null;
    if ($b !== null) return $b;
    $type = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($type, 'application/json') !== false) {
        $raw = file_get_contents('php://input') ?: '';
        if (strlen($raw) > 200_000) fail(413, 'Request too large.');
        $b = json_decode($raw, true);
        if (!is_array($b)) fail(400, 'Invalid JSON.');
    } else {
        $b = $_POST;
    }
    return $b;
}

function client_ip(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

/** IPs are only kept hashed (for rate limits), never in plain text. */
function ip_hash(): string
{
    return substr(hash('sha256', client_ip() . '|' . (config()['setup_key'] ?? 'meriity')), 0, 32);
}

/* ---------- validation ---------- */

final class V
{
    private array $errors = [];
    private array $out = [];

    public function __construct(private array $in) {}

    private function raw(string $k): string
    {
        $v = $this->in[$k] ?? '';
        if (is_array($v)) return '';
        // strip control characters except new lines and tabs
        return trim(preg_replace('/[^\P{C}\n\t]/u', '', (string) $v) ?? '');
    }

    public function str(string $k, int $max, bool $required = false, int $min = 0, string $label = ''): self
    {
        $v = $this->raw($k);
        $label = $label ?: ucfirst($k);
        if ($v === '') {
            if ($required) $this->errors[$k][] = "$label is required.";
            $this->out[$k] = null;
            return $this;
        }
        if (mb_strlen($v) < $min) $this->errors[$k][] = "$label is too short.";
        if (mb_strlen($v) > $max) $this->errors[$k][] = "$label is too long (max $max characters).";
        $this->out[$k] = $v;
        return $this;
    }

    public function email(string $k = 'email', bool $required = true): self
    {
        $v = strtolower($this->raw($k));
        if ($v === '') {
            if ($required) $this->errors[$k][] = 'Email is required.';
            $this->out[$k] = null;
            return $this;
        }
        if (mb_strlen($v) > 190 || !filter_var($v, FILTER_VALIDATE_EMAIL)) $this->errors[$k][] = 'Please enter a valid email address.';
        $this->out[$k] = $v;
        return $this;
    }

    public function url(string $k, bool $required = false): self
    {
        $this->str($k, 300, $required);
        $v = $this->out[$k];
        if ($v !== null && !preg_match('~^https?://~i', $v)) $v = 'https://' . $v;
        if ($v !== null && !filter_var($v, FILTER_VALIDATE_URL)) $this->errors[$k][] = 'Please enter a valid link.';
        $this->out[$k] = $v;
        return $this;
    }

    public function oneOf(string $k, array $allowed, ?string $default = null): self
    {
        $v = $this->raw($k);
        if ($v === '' && $default !== null) $v = $default;
        if (!in_array($v, $allowed, true)) $this->errors[$k][] = 'Invalid value.';
        $this->out[$k] = $v;
        return $this;
    }

    /** Small key → value map (extra form fields), stored as JSON. */
    public function meta(string $k = 'meta'): self
    {
        $m = $this->in[$k] ?? null;
        $clean = [];
        if (is_array($m)) {
            foreach (array_slice($m, 0, 20, true) as $mk => $mv) {
                if (!is_scalar($mv)) continue;
                $mk = mb_substr(preg_replace('/[^\w .:-]/u', '', (string) $mk) ?? '', 0, 60);
                $mv = mb_substr(trim((string) $mv), 0, 1000);
                if ($mk !== '' && $mv !== '') $clean[$mk] = $mv;
            }
        }
        $this->out[$k] = $clean ? json_encode($clean, JSON_UNESCAPED_UNICODE) : null;
        return $this;
    }

    public function data(): array
    {
        if ($this->errors) fail(422, 'Please check the highlighted fields.', $this->errors);
        return $this->out;
    }
}

/** Bots fill every field; people never see this one. */
function honeypot(): void
{
    $b = body();
    if (!empty($b['_hp']) || !empty($b['website_url'])) ok(['message' => 'Thanks!'], 201); // pretend success
}

/* ---------- rate limits ---------- */

/** At most $max hits per $minutes for this IP in this bucket. */
function rate_limit(string $bucket, int $max, int $minutes): void
{
    $since = gmdate('Y-m-d H:i:s', time() - $minutes * 60);
    $n = (int) q('SELECT COUNT(*) FROM rate_hits WHERE bucket = ? AND ip_hash = ? AND created_at > ?', [$bucket, ip_hash(), $since])->fetchColumn();
    if ($n >= $max) fail(429, 'Too many requests. Please wait a few minutes and try again.');
    q('INSERT INTO rate_hits (bucket, ip_hash, created_at) VALUES (?, ?, ?)', [$bucket, ip_hash(), now()]);
    if (random_int(1, 50) === 1) q('DELETE FROM rate_hits WHERE created_at < ?', [gmdate('Y-m-d H:i:s', time() - 86400)]);
}

/* ---------- admin sessions ---------- */

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('meriity_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/api/',
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.gc_maxlifetime', '28800');
    session_start();
}

/** The signed-in admin, or a 401. Mutating requests must also carry the X-Requested-With header (CSRF guard). */
function require_admin(): array
{
    start_session();
    $id = $_SESSION['admin_id'] ?? null;
    $seen = $_SESSION['seen'] ?? 0;
    if (!$id || time() - $seen > 8 * 3600) {
        $_SESSION = [];
        fail(401, 'Please sign in.');
    }
    $_SESSION['seen'] = time();
    if ($_SERVER['REQUEST_METHOD'] !== 'GET' && ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'meriity-admin') {
        fail(403, 'Missing request header.');
    }
    $admin = q('SELECT id, email, name, created_at, last_login_at FROM admins WHERE id = ?', [$id])->fetch();
    if (!$admin) fail(401, 'Please sign in.');
    session_write_close(); // don't hold the session lock during the request
    return $admin;
}

/* ---------- lists ---------- */

function paging(): array
{
    $page = max(1, (int) ($_GET['page'] ?? 1));
    $per = min(100, max(5, (int) ($_GET['per'] ?? 25)));
    return [$page, $per, ($page - 1) * $per];
}

/** LIKE pattern with wildcards escaped. */
function like(string $s): string
{
    return '%' . addcslashes($s, '%_\\') . '%';
}

function csv_out(string $name, array $header, iterable $rows): never
{
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $name . '-' . gmdate('Y-m-d') . '.csv"');
    header('Cache-Control: no-store');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF"); // so Excel reads UTF-8
    fputcsv($out, $header);
    foreach ($rows as $r) {
        // Neutralise spreadsheet formulas in user-supplied text.
        $r = array_map(fn($v) => is_string($v) && $v !== '' && strpbrk($v[0], '=+-@') !== false ? "'" . $v : $v, $r);
        fputcsv($out, $r);
    }
    exit;
}
