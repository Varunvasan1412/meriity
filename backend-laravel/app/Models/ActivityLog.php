<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityLog extends Model
{
    use PlainDates;

    public const UPDATED_AT = null;

    protected $fillable = ['admin_id', 'action', 'subject_type', 'subject_id', 'details', 'ip', 'user_agent'];

    public function admin(): BelongsTo
    {
        return $this->belongsTo(Admin::class);
    }
}
