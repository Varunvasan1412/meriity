<?php
/* Public endpoints: the website's forms post here. */

declare(strict_types=1);

const ENQUIRY_STATUSES = ['new', 'in_progress', 'closed', 'spam'];

/** Short label for where a form was sent from, e.g. "/insights/guides/". */
function page_of(array $b): ?string
{
    $p = isset($b['page']) && is_string($b['page']) ? trim($b['page']) : '';
    if ($p === '' && !empty($_SERVER['HTTP_REFERER'])) $p = (string) parse_url($_SERVER['HTTP_REFERER'], PHP_URL_PATH);
    return $p === '' ? null : mb_substr($p, 0, 300);
}

function route_public(string $method, string $path): void
{
    if ($method === 'GET' && $path === 'health') {
        $db = 'up';
        try {
            db()->query('SELECT 1');
        } catch (Throwable) {
            $db = 'down';
        }
        ok(['status' => 'ok', 'version' => API_VERSION, 'db' => $db]);
    }

    /* Contact / Book a Growth Call */
    if ($method === 'POST' && $path === 'contact') {
        honeypot();
        rate_limit('contact', 8, 15);
        $b = body();
        $d = (new V($b))
            ->str('name', 120, true, 2, 'Name')
            ->email()
            ->str('phone', 40)
            ->str('company', 160, false, 0, 'Business name')
            ->str('website', 300, false, 0, 'Website')
            ->str('message', 5000, false, 0, 'Message')
            ->str('source', 120)
            ->meta()
            ->data();
        $t = now();
        q(
            'INSERT INTO enquiries (name, email, phone, company, website, message, source, page, meta, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [$d['name'], $d['email'], $d['phone'], $d['company'], $d['website'], $d['message'], $d['source'], page_of($b), $d['meta'], 'new', $t, $t],
        );
        ok(['id' => (int) db()->lastInsertId(), 'message' => 'Thanks! We will get back to you soon.'], 201);
    }

    /* Growth Notes newsletter */
    if ($method === 'POST' && $path === 'newsletter') {
        honeypot();
        rate_limit('newsletter', 10, 15);
        $b = body();
        $d = (new V($b))->email()->str('firstName', 80, false, 0, 'First name')->str('source', 120)->data();
        subscribe($d['email'], $d['firstName'], $d['source'] ?: 'Growth Notes', page_of($b));
        ok(['message' => "You're subscribed. Look out for the next Growth Notes."], 201);
    }

    /* Guides & Playbooks: download request */
    if ($method === 'POST' && $path === 'downloads') {
        honeypot();
        rate_limit('downloads', 10, 15);
        $b = body();
        $d = (new V($b))
            ->str('name', 120, true, 1, 'First name')
            ->email()
            ->str('company', 160, false, 0, 'Business name')
            ->str('resource', 200, true, 1, 'Guide')
            ->data();
        $sub = !empty($b['subscribe']) && $b['subscribe'] !== 'false' ? 1 : 0;
        q(
            'INSERT INTO downloads (name, email, company, resource, subscribed, page, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [$d['name'], $d['email'], $d['company'], $d['resource'], $sub, page_of($b), 'new', now()],
        );
        if ($sub) subscribe($d['email'], $d['name'], 'Guide download', page_of($b));
        ok(['message' => "Thanks! We'll send it to your inbox shortly."], 201);
    }

    /* Careers: application (with CV) or talent network */
    if ($method === 'POST' && $path === 'applications') {
        honeypot();
        rate_limit('applications', 5, 30);
        $b = body();
        $d = (new V($b))
            ->oneOf('kind', ['application', 'talent'], 'application')
            ->str('role', 160, false, 0, 'Role')
            ->str('name', 120, true, 2, 'Name')
            ->email()
            ->str('phone', 40)
            ->str('location', 120)
            ->str('area', 120)
            ->url('linkedin')
            ->str('note', 5000, false, 0, 'Note')
            ->data();
        $cv = save_cv($d['kind'] === 'application');
        $t = now();
        q(
            'INSERT INTO applications (kind, role, name, email, phone, location, area, linkedin, note, cv_file, cv_name, cv_size, page, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                $d['kind'], $d['kind'] === 'talent' ? ($d['role'] ?: 'Talent network') : $d['role'], $d['name'], $d['email'], $d['phone'],
                $d['location'], $d['area'], $d['linkedin'], $d['note'], $cv['file'] ?? null, $cv['name'] ?? null, $cv['size'] ?? null,
                page_of($b), 'new', $t, $t,
            ],
        );
        ok(['id' => (int) db()->lastInsertId(), 'message' => 'Thanks! Your details are with our team.'], 201);
    }

    fail(404, 'Not found.');
}

function subscribe(string $email, ?string $first, ?string $source, ?string $page): void
{
    $t = now();
    $row = q('SELECT id, status FROM subscribers WHERE email = ?', [$email])->fetch();
    if ($row) {
        q('UPDATE subscribers SET status = ?, first_name = COALESCE(?, first_name), updated_at = ? WHERE id = ?', ['subscribed', $first, $t, $row['id']]);
        return;
    }
    q(
        'INSERT INTO subscribers (email, first_name, source, page, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [$email, $first, $source, $page, 'subscribed', $t, $t],
    );
}

/** Validates and stores the uploaded CV under a random name. Returns null when none was sent (and none is required). */
function save_cv(bool $required): ?array
{
    $f = $_FILES['cv'] ?? null;
    if (!$f || ($f['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        if ($required) fail(422, 'Please attach your CV.', ['cv' => ['Please attach your CV (PDF or Word).']]);
        return null;
    }
    $max = (int) (config()['cv_max_mb'] ?? 8);
    if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE || $f['size'] > $max * 1024 * 1024) {
        fail(422, 'That file is too big.', ['cv' => ["Please keep your CV under {$max} MB."]]);
    }
    if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) fail(400, 'The upload did not complete. Please try again.');

    $ext = strtolower(pathinfo((string) $f['name'], PATHINFO_EXTENSION));
    $types = [
        'pdf' => ['application/pdf'],
        'doc' => ['application/msword', 'application/octet-stream', 'application/vnd.ms-office', 'application/CDFV2'],
        'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
    ];
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']) ?: '';
    if (!isset($types[$ext]) || !in_array($mime, $types[$ext], true)) {
        fail(422, 'Please upload a PDF or Word file.', ['cv' => ['Please upload a PDF or Word file (.pdf, .doc, .docx).']]);
    }
    $file = bin2hex(random_bytes(16)) . '.' . $ext;
    $dest = storage_dir() . '/cvs/' . $file;
    if (!move_uploaded_file($f['tmp_name'], $dest)) fail(500, 'Could not save the file. Please try again.');
    @chmod($dest, 0640);
    $name = mb_substr(preg_replace('/[^\w .()-]/u', '_', basename((string) $f['name'])) ?? 'cv', 0, 200);
    return ['file' => $file, 'name' => $name, 'size' => (int) $f['size']];
}
