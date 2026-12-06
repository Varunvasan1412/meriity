<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    use PlainDates;

    public const STATUSES = ['new', 'reviewing', 'shortlisted', 'interview', 'rejected', 'hired'];

    protected $fillable = ['kind', 'role', 'name', 'email', 'phone', 'location', 'area', 'linkedin', 'note', 'cv_file', 'cv_name', 'cv_size', 'page', 'status', 'admin_note'];

    // The stored file path never leaves the server; the admin panel downloads CVs through /admin/applications/{id}/cv.
    protected $hidden = ['cv_file'];
}
