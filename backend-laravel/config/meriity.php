<?php

return [
    // Needed once, to create the first admin account at /admin. Blank it afterwards to switch setup off.
    'setup_key' => env('MERIITY_SETUP_KEY', ''),

    // Largest CV upload, in MB. (PHP's upload_max_filesize in hPanel must be at least this.)
    'cv_max_mb' => (int) env('MERIITY_CV_MAX_MB', 8),

    // Cloudflare Turnstile secret key ("are you human?" check on the Careers forms). Empty = off.
    'turnstile_secret' => env('TURNSTILE_SECRET_KEY', ''),

    // Admin sessions: signed out after this long without activity, and after this long in total, whatever happens.
    'idle_minutes' => (int) env('MERIITY_IDLE_MINUTES', 120),
    'absolute_hours' => (int) env('MERIITY_ABSOLUTE_HOURS', 12),

    // Wrong passwords before an account is locked, and for how long.
    'lockout_attempts' => 5,
    'lockout_minutes' => 15,

    /*
     * Roles and what each may do. "*" matches anything in that position.
     *   {inbox}.view | .edit (status, notes) | .delete | .export      inbox = enquiries, applications, subscribers, downloads
     *   applications.cv    open and download CVs
     *   team.manage        add people, change roles, reset passwords (admins can't touch owners)
     *   team.owners        manage owners too
     *   activity.view      the activity log
     */
    'roles' => [
        'owner' => [
            'label' => 'Owner',
            'summary' => 'Everything, including managing other owners.',
            'can' => ['*'],
        ],
        'admin' => [
            'label' => 'Admin',
            'summary' => 'All inboxes, delete and export, manage the team (not owners), see activity.',
            'can' => ['*.view', '*.edit', '*.delete', '*.export', 'applications.cv', 'team.manage', 'activity.view'],
        ],
        'editor' => [
            'label' => 'Editor',
            'summary' => 'Work every inbox: update status and notes, export, open CVs. No deleting, no team.',
            'can' => [
                'enquiries.view', 'enquiries.edit', 'enquiries.export',
                'applications.view', 'applications.edit', 'applications.export', 'applications.cv',
                'subscribers.view', 'subscribers.edit', 'subscribers.export',
                'downloads.view', 'downloads.edit', 'downloads.export',
            ],
        ],
        'recruiter' => [
            'label' => 'Recruiter',
            'summary' => 'Applications only, including CVs.',
            'can' => ['applications.view', 'applications.edit', 'applications.export', 'applications.cv'],
        ],
        'viewer' => [
            'label' => 'Viewer',
            'summary' => 'Read-only: sees the inboxes, changes nothing, no CVs or exports.',
            'can' => ['enquiries.view', 'applications.view', 'subscribers.view', 'downloads.view'],
        ],
    ],

    'inboxes' => ['enquiries', 'applications', 'subscribers', 'downloads'],
];
