<?php
/*
 * Meriity API settings. Copy this file to ONE of these places and fill it in:
 *
 *   1. (best) one folder ABOVE public_html, named meriity-config.php
 *      e.g. /home/u123456789/domains/demo.meriity.com/meriity-config.php
 *      It is then never inside the website, and uploading a new build can't overwrite or delete it.
 *   2. next to this file, as api/config.php (also blocked from the web by api/.htaccess).
 *
 * The database is the MySQL database you create in Hostinger hPanel → Databases.
 */
return [
    'db' => [
        'driver'   => 'mysql',              // 'mysql' on Hostinger; 'sqlite' for local testing
        'host'     => 'localhost',
        'port'     => 3306,
        'name'     => 'u123456789_meriity',
        'user'     => 'u123456789_meriity',
        'password' => 'CHANGE-ME',
        // 'sqlite_path' => __DIR__ . '/storage/dev.sqlite',   // only for driver 'sqlite'
    ],

    // A long random phrase. Needed once, to create the first admin account at /admin.
    // After setup you can blank it out ('') to switch setup off completely.
    'setup_key' => 'CHANGE-ME-to-a-long-random-phrase',

    // Where uploaded CVs are kept. Leave null to use a folder named meriity-storage one level above public_html
    // (created automatically), falling back to api/storage/ inside the site.
    'storage_dir' => null,

    // Other sites allowed to call the API with cookies (local development only). The live site is same-origin.
    'cors_origins' => ['http://localhost:3002'],

    'cv_max_mb' => 8,
];
