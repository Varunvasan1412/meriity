<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Download extends Model
{
    use PlainDates;

    public const STATUSES = ['new', 'sent'];

    protected $fillable = ['name', 'email', 'company', 'resource', 'subscribed', 'page', 'status'];

    // Sent as 0/1, like the other APIs the admin panel reads.
    protected $casts = ['subscribed' => 'integer'];
}
