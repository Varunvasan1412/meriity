<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscriber extends Model
{
    use PlainDates;

    public const STATUSES = ['subscribed', 'unsubscribed'];

    // protected $fillable = ['email', 'first_name', 'source', 'page', 'status']; (before 1 Dec)
    protected $fillable = ['email', 'first_name', 'source', 'page', 'status', 'unsubscribed_at', 'unsubscribe_reason'];

    protected $casts = ['unsubscribed_at' => 'datetime'];

    // The admin panel shows each subscriber's personal unsubscribe link (to paste into newsletter emails).
    protected $appends = ['unsubscribe_url'];

    /** A per-email code, so an unsubscribe link only works for its own address (signed with the app key). */
    public static function token(string $email): string
    {
        return substr(hash_hmac('sha256', 'unsubscribe|'.strtolower(trim($email)), (string) config('app.key')), 0, 32);
    }

    /** https://demo.meriity.com/unsubscribe/?e=…&t=… (the site address is APP_URL without /api). */
    public function getUnsubscribeUrlAttribute(): string
    {
        $site = preg_replace('~/api/?$~', '', rtrim((string) config('app.url'), '/'));

        return $site.'/unsubscribe/?'.http_build_query(['e' => $this->email, 't' => self::token((string) $this->email)]);
    }
}
