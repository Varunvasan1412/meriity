<?php

namespace App\Models;

use DateTimeInterface;

/** Dates go out as "2026-11-30 09:11:00" (UTC), the format the admin panel reads. */
trait PlainDates
{
    protected function serializeDate(DateTimeInterface $date): string
    {
        return $date->format('Y-m-d H:i:s');
    }
}
