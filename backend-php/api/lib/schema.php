<?php
/* Database tables. Created (if missing) when the first admin is set up at /admin; safe to run again. */

declare(strict_types=1);

function schema_sql(): array
{
    $sqlite = is_sqlite();
    $id = $sqlite ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY';
    $text = $sqlite ? 'TEXT' : 'TEXT';
    $tail = $sqlite ? '' : ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    $dt = $sqlite ? 'TEXT' : 'DATETIME';

    $tables = [
        // Book a Growth Call / contact panel on every page, plus any other general enquiry.
        "CREATE TABLE IF NOT EXISTS enquiries (
            id $id,
            name VARCHAR(120) NOT NULL,
            email VARCHAR(190) NOT NULL,
            phone VARCHAR(40) NULL,
            company VARCHAR(160) NULL,
            website VARCHAR(300) NULL,
            message $text NULL,
            source VARCHAR(120) NULL,
            page VARCHAR(300) NULL,
            meta $text NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'new',
            admin_note $text NULL,
            created_at $dt NOT NULL,
            updated_at $dt NOT NULL
        )$tail",
        // Careers: role applications and the talent network.
        "CREATE TABLE IF NOT EXISTS applications (
            id $id,
            kind VARCHAR(20) NOT NULL DEFAULT 'application',
            role VARCHAR(160) NULL,
            name VARCHAR(120) NOT NULL,
            email VARCHAR(190) NOT NULL,
            phone VARCHAR(40) NULL,
            location VARCHAR(120) NULL,
            area VARCHAR(120) NULL,
            linkedin VARCHAR(300) NULL,
            note $text NULL,
            cv_file VARCHAR(120) NULL,
            cv_name VARCHAR(200) NULL,
            cv_size INT NULL,
            page VARCHAR(300) NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'new',
            admin_note $text NULL,
            created_at $dt NOT NULL,
            updated_at $dt NOT NULL
        )$tail",
        // Growth Notes newsletter.
        "CREATE TABLE IF NOT EXISTS subscribers (
            id $id,
            email VARCHAR(190) NOT NULL UNIQUE,
            first_name VARCHAR(80) NULL,
            source VARCHAR(120) NULL,
            page VARCHAR(300) NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'subscribed',
            created_at $dt NOT NULL,
            updated_at $dt NOT NULL
        )$tail",
        // Guides & Playbooks download requests.
        "CREATE TABLE IF NOT EXISTS downloads (
            id $id,
            name VARCHAR(120) NOT NULL,
            email VARCHAR(190) NOT NULL,
            company VARCHAR(160) NULL,
            resource VARCHAR(200) NOT NULL,
            subscribed TINYINT NOT NULL DEFAULT 0,
            page VARCHAR(300) NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'new',
            created_at $dt NOT NULL
        )$tail",
        "CREATE TABLE IF NOT EXISTS admins (
            id $id,
            email VARCHAR(190) NOT NULL UNIQUE,
            name VARCHAR(120) NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            last_login_at $dt NULL,
            created_at $dt NOT NULL
        )$tail",
        "CREATE TABLE IF NOT EXISTS rate_hits (
            id $id,
            bucket VARCHAR(40) NOT NULL,
            ip_hash VARCHAR(64) NOT NULL,
            created_at $dt NOT NULL
        )$tail",
    ];
    $indexes = [
        'CREATE INDEX idx_enq_status ON enquiries (status, created_at)',
        'CREATE INDEX idx_app_status ON applications (status, created_at)',
        'CREATE INDEX idx_dl_created ON downloads (created_at)',
        'CREATE INDEX idx_rate ON rate_hits (bucket, ip_hash, created_at)',
    ];
    return [$tables, $indexes];
}

function install_schema(): void
{
    [$tables, $indexes] = schema_sql();
    foreach ($tables as $sql) db()->exec($sql);
    foreach ($indexes as $sql) {
        try {
            db()->exec($sql);
        } catch (PDOException) {
            // already exists
        }
    }
}

function schema_ready(): bool
{
    try {
        q('SELECT 1 FROM admins LIMIT 1');
        return true;
    } catch (PDOException) {
        return false;
    }
}
