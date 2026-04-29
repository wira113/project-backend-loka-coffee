<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Seat extends Model
{
    protected $fillable = [
        'code',
        'row',
        'number',
        'section',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'number' => 'integer',
    ];

    /**
     * Get the order seats for the seat.
     *
     * @return HasMany<OrderSeat, $this>
     */
    public function orderSeats(): HasMany
    {
        return $this->hasMany(OrderSeat::class);
    }
}
