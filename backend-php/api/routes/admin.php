<?php
/* Admin endpoints (/api/admin/...): sign-in, the four inboxes, status and notes, CV download, CSV export. */

declare(strict_types=1);

const APP_STATUSES = ['new', 'reviewing', 'shortlisted', 'interview', 'rejected', 'hired'];
const SUB_STATUSES = ['subscribed', 'unsubscribed'];
const DL_STATUSES = ['new', 'sent'];

function route_admin(string $method, string $path): void
{
    /* ---- setup & session ---- */

    if ($method === 'GET' && $path === 'admin/status') {
        $ready = schema_ready();
        $hasAdmin = $ready && (int) q('SELECT COUNT(*) FROM admins')->fetchColumn() > 0;
        ok(['installed' => $hasAdmin, 'setupOpen' => !$hasAdmin && !empty(config()['setup_key'])]);
    }

    if ($method === 'POST' && $path === 'admin/setup') {
        $key = (string) (config()['setup_key'] ?? '');
        install_schema();
        rate_limit('setup', 10, 60);
        if ((int) q('SELECT COUNT(*) FROM admins')->fetchColumn() > 0) fail(409, 'Setup is already done. Please sign in.');
        $b = body();
        if ($key === '' || !hash_equals($key, (string) ($b['setupKey'] ?? ''))) fail(403, 'The setup key is not right.', ['setupKey' => ['The setup key is not right.']]);
        $d = (new V($b))->str('name', 120, true, 2, 'Name')->email()->str('password', 200, true, 10, 'Password')->data();
        q('INSERT INTO admins (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)', [$d['email'], $d['name'], password_hash($d['password'], PASSWORD_DEFAULT), now()]);
        sign_in((int) db()->lastInsertId());
        ok(['message' => 'Admin account created.'], 201);
    }

    if ($method === 'POST' && $path === 'admin/login') {
        if (!schema_ready()) fail(409, 'The admin panel is not set up yet.');
        rate_limit('login', 10, 15);
        $b = body();
        $email = strtolower(trim((string) ($b['email'] ?? '')));
        $row = q('SELECT id, password_hash FROM admins WHERE email = ?', [$email])->fetch();
        // Same work whether or not the account exists, so timing doesn't reveal which emails are admins.
        $hash = $row['password_hash'] ?? password_hash('not-an-account', PASSWORD_DEFAULT);
        if (!password_verify((string) ($b['password'] ?? ''), $hash) || !$row) {
            fail(401, 'That email and password do not match.');
        }
        if (password_needs_rehash($row['password_hash'], PASSWORD_DEFAULT)) {
            q('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash((string) $b['password'], PASSWORD_DEFAULT), $row['id']]);
        }
        sign_in((int) $row['id']);
        ok(['message' => 'Signed in.']);
    }

    if ($method === 'POST' && $path === 'admin/logout') {
        start_session();
        $_SESSION = [];
        session_destroy();
        setcookie('meriity_admin', '', ['expires' => time() - 3600, 'path' => '/api/', 'httponly' => true, 'samesite' => 'Strict']);
        ok(['message' => 'Signed out.']);
    }

    // Everything below needs a signed-in admin.
    $me = require_admin();

    if ($method === 'GET' && $path === 'admin/me') ok(['admin' => $me]);

    if ($method === 'POST' && $path === 'admin/password') {
        rate_limit('password', 10, 15);
        $b = body();
        $hash = q('SELECT password_hash FROM admins WHERE id = ?', [$me['id']])->fetchColumn();
        if (!password_verify((string) ($b['current'] ?? ''), (string) $hash)) fail(422, 'Your current password is not right.', ['current' => ['Your current password is not right.']]);
        $d = (new V($b))->str('password', 200, true, 10, 'New password')->data();
        q('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash($d['password'], PASSWORD_DEFAULT), $me['id']]);
        ok(['message' => 'Password changed.']);
    }

    /* Admin accounts: list and add (any admin can add another). */
    if ($method === 'GET' && $path === 'admin/admins') {
        ok(['items' => q('SELECT id, email, name, last_login_at, created_at FROM admins ORDER BY id')->fetchAll()]);
    }
    if ($method === 'POST' && $path === 'admin/admins') {
        $d = (new V(body()))->str('name', 120, true, 2, 'Name')->email()->str('password', 200, true, 10, 'Password')->data();
        if (q('SELECT id FROM admins WHERE email = ?', [$d['email']])->fetch()) fail(422, 'That email already has an account.', ['email' => ['That email already has an account.']]);
        q('INSERT INTO admins (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)', [$d['email'], $d['name'], password_hash($d['password'], PASSWORD_DEFAULT), now()]);
        ok(['message' => 'Admin added.'], 201);
    }
    if ($method === 'DELETE' && preg_match('~^admin/admins/(\d+)$~', $path, $m)) {
        if ((int) $m[1] === (int) $me['id']) fail(422, "You can't remove your own account.");
        q('DELETE FROM admins WHERE id = ?', [(int) $m[1]]);
        ok(['message' => 'Admin removed.']);
    }

    /* ---- dashboard ---- */

    if ($method === 'GET' && $path === 'admin/stats') {
        $week = gmdate('Y-m-d H:i:s', time() - 7 * 86400);
        $c = fn(string $sql, array $p = []) => (int) q($sql, $p)->fetchColumn();
        ok([
            'enquiries' => ['new' => $c("SELECT COUNT(*) FROM enquiries WHERE status = 'new'"), 'week' => $c('SELECT COUNT(*) FROM enquiries WHERE created_at > ? AND status <> ?', [$week, 'spam']), 'total' => $c("SELECT COUNT(*) FROM enquiries WHERE status <> 'spam'")],
            'applications' => ['new' => $c("SELECT COUNT(*) FROM applications WHERE status = 'new'"), 'week' => $c('SELECT COUNT(*) FROM applications WHERE created_at > ?', [$week]), 'total' => $c('SELECT COUNT(*) FROM applications')],
            'subscribers' => ['week' => $c("SELECT COUNT(*) FROM subscribers WHERE created_at > ? AND status = 'subscribed'", [$week]), 'total' => $c("SELECT COUNT(*) FROM subscribers WHERE status = 'subscribed'")],
            'downloads' => ['new' => $c("SELECT COUNT(*) FROM downloads WHERE status = 'new'"), 'week' => $c('SELECT COUNT(*) FROM downloads WHERE created_at > ?', [$week]), 'total' => $c('SELECT COUNT(*) FROM downloads')],
            'recent' => [
                'enquiries' => q("SELECT id, name, email, company, source, status, created_at FROM enquiries WHERE status <> 'spam' ORDER BY id DESC LIMIT 5")->fetchAll(),
                'applications' => q('SELECT id, kind, role, name, email, status, created_at FROM applications ORDER BY id DESC LIMIT 5')->fetchAll(),
            ],
        ]);
    }

    /* ---- the four inboxes ---- */

    $res = [
        'enquiries' => [
            'cols' => 'id, name, email, phone, company, website, message, source, page, meta, status, admin_note, created_at, updated_at',
            'search' => ['name', 'email', 'company', 'message', 'phone'],
            'statuses' => ENQUIRY_STATUSES,
            'filters' => ['source'],
            'csv' => ['id', 'created_at', 'status', 'name', 'email', 'phone', 'company', 'website', 'source', 'page', 'message', 'meta', 'admin_note'],
        ],
        'applications' => [
            'cols' => 'id, kind, role, name, email, phone, location, area, linkedin, note, cv_name, cv_size, page, status, admin_note, created_at, updated_at',
            'search' => ['name', 'email', 'role', 'location', 'note'],
            'statuses' => APP_STATUSES,
            'filters' => ['kind', 'role'],
            'csv' => ['id', 'created_at', 'status', 'kind', 'role', 'name', 'email', 'phone', 'location', 'area', 'linkedin', 'cv_name', 'note', 'admin_note'],
        ],
        'subscribers' => [
            'cols' => 'id, email, first_name, source, page, status, created_at, updated_at',
            'search' => ['email', 'first_name'],
            'statuses' => SUB_STATUSES,
            'filters' => ['source'],
            'csv' => ['id', 'created_at', 'status', 'email', 'first_name', 'source', 'page'],
        ],
        'downloads' => [
            'cols' => 'id, name, email, company, resource, subscribed, page, status, created_at',
            'search' => ['name', 'email', 'company', 'resource'],
            'statuses' => DL_STATUSES,
            'filters' => ['resource'],
            'csv' => ['id', 'created_at', 'status', 'resource', 'name', 'email', 'company', 'subscribed', 'page'],
        ],
    ];

    if (preg_match('~^admin/(enquiries|applications|subscribers|downloads)(?:/(\d+|export|facets))?(?:/(cv))?$~', $path, $m)) {
        $table = $m[1];
        $R = $res[$table];
        $id = isset($m[2]) && ctype_digit($m[2]) ? (int) $m[2] : null;
        $action = $m[2] ?? '';

        // Values for the filter menus (e.g. every source seen so far).
        if ($method === 'GET' && $action === 'facets') {
            $out = [];
            foreach ($R['filters'] as $f) {
                $out[$f] = array_column(q("SELECT DISTINCT $f AS v FROM $table WHERE $f IS NOT NULL AND $f <> '' ORDER BY $f")->fetchAll(), 'v');
            }
            ok(['statuses' => $R['statuses'], 'filters' => $out]);
        }

        if ($method === 'GET' && $id === null) {
            [$where, $params] = list_where($R);
            if ($action === 'export') {
                $cols = implode(', ', $R['csv']);
                $rows = q("SELECT $cols FROM $table $where ORDER BY id DESC", $params);
                csv_out("meriity-$table", $R['csv'], (function () use ($rows) {
                    while ($r = $rows->fetch(PDO::FETCH_NUM)) yield $r;
                })());
            }
            [$page, $per, $off] = paging();
            $total = (int) q("SELECT COUNT(*) FROM $table $where", $params)->fetchColumn();
            $items = q("SELECT {$R['cols']} FROM $table $where ORDER BY id DESC LIMIT $per OFFSET $off", $params)->fetchAll();
            ok(['items' => $items, 'total' => $total, 'page' => $page, 'per' => $per]);
        }

        if ($id !== null) {
            $row = q("SELECT {$R['cols']} FROM $table WHERE id = ?", [$id])->fetch();
            if (!$row) fail(404, 'Not found.');

            if ($method === 'GET' && ($m[3] ?? '') === 'cv') {
                if ($table !== 'applications') fail(404, 'Not found.');
                send_cv($id);
            }
            if ($method === 'GET') ok(['item' => $row]);

            if ($method === 'PATCH') {
                $b = body();
                $sets = [];
                $p = [];
                if (array_key_exists('status', $b)) {
                    if (!in_array($b['status'], $R['statuses'], true)) fail(422, 'Invalid status.');
                    $sets[] = 'status = ?';
                    $p[] = $b['status'];
                }
                if (array_key_exists('admin_note', $b) && in_array($table, ['enquiries', 'applications'], true)) {
                    $sets[] = 'admin_note = ?';
                    $p[] = mb_substr(trim((string) $b['admin_note']), 0, 5000) ?: null;
                }
                if (!$sets) fail(422, 'Nothing to change.');
                if ($table !== 'downloads') {
                    $sets[] = 'updated_at = ?';
                    $p[] = now();
                }
                $p[] = $id;
                q("UPDATE $table SET " . implode(', ', $sets) . ' WHERE id = ?', $p);
                ok(['item' => q("SELECT {$R['cols']} FROM $table WHERE id = ?", [$id])->fetch()]);
            }

            if ($method === 'DELETE') {
                if ($table === 'applications') {
                    $file = q('SELECT cv_file FROM applications WHERE id = ?', [$id])->fetchColumn();
                    if ($file) @unlink(storage_dir() . '/cvs/' . basename((string) $file));
                }
                q("DELETE FROM $table WHERE id = ?", [$id]);
                ok(['message' => 'Deleted.']);
            }
        }
    }

    fail(404, 'Not found.');
}

function sign_in(int $id): void
{
    start_session();
    session_regenerate_id(true);
    $_SESSION['admin_id'] = $id;
    $_SESSION['seen'] = time();
    q('UPDATE admins SET last_login_at = ? WHERE id = ?', [now(), $id]);
}

/** WHERE clause from ?q= (search), ?status= and the resource's own filters. Column names come from the fixed list above. */
function list_where(array $R): array
{
    $w = [];
    $p = [];
    $s = trim((string) ($_GET['q'] ?? ''));
    if ($s !== '') {
        $parts = [];
        foreach ($R['search'] as $col) {
            $parts[] = "$col LIKE ?";
            $p[] = like($s);
        }
        $w[] = '(' . implode(' OR ', $parts) . ')';
    }
    $status = (string) ($_GET['status'] ?? '');
    if ($status !== '' && in_array($status, $R['statuses'], true)) {
        $w[] = 'status = ?';
        $p[] = $status;
    } elseif ($status === '' && in_array('spam', $R['statuses'], true)) {
        $w[] = "status <> 'spam'"; // spam stays out of "All" unless asked for
    }
    foreach ($R['filters'] as $f) {
        $v = (string) ($_GET[$f] ?? '');
        if ($v !== '') {
            $w[] = "$f = ?";
            $p[] = $v;
        }
    }
    return [$w ? 'WHERE ' . implode(' AND ', $w) : '', $p];
}

function send_cv(int $id): never
{
    $r = q('SELECT cv_file, cv_name FROM applications WHERE id = ?', [$id])->fetch();
    if (!$r || !$r['cv_file']) fail(404, 'No CV on this application.');
    $path = storage_dir() . '/cvs/' . basename((string) $r['cv_file']);
    if (!is_file($path)) fail(404, 'The CV file is missing on the server.');
    $ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));
    $types = ['pdf' => 'application/pdf', 'doc' => 'application/msword', 'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    $name = str_replace(['"', "\r", "\n"], '', (string) ($r['cv_name'] ?: "cv.$ext"));
    header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
    header('Content-Disposition: ' . (($_GET['inline'] ?? '') === '1' && $ext === 'pdf' ? 'inline' : 'attachment') . '; filename="' . $name . '"');
    header('Content-Length: ' . filesize($path));
    header('Cache-Control: private, no-store');
    header('X-Content-Type-Options: nosniff');
    readfile($path);
    exit;
}
