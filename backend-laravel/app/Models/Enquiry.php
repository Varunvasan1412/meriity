<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    use PlainDates;

    public const STATUSES = ['new', 'in_progress', 'closed', 'spam'];

    protected $fillable = ['name', 'email', 'phone', 'company', 'website', 'message', 'source', 'page', 'meta', 'status', 'admin_note'];
}
