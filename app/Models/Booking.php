<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id',
        'package_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'booking_date',
        'booking_time',
        'num_persons',
        'total_price',
        'notes',
        'status',
        'payment_method',
        'payment_proof',
    ];

    protected $casts = [
        'booking_date' => 'date',
        'num_persons' => 'integer',
        'total_price' => 'decimal:2',
    ];

    /**
     * Get the user that made the booking.
     *
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the package associated with the booking.
     *
     * @return BelongsTo<BookingPackage, $this>
     */
    public function package(): BelongsTo
    {
        return $this->belongsTo(BookingPackage::class, 'package_id');
    }
}
