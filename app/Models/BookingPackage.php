<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BookingPackage extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'label',
        'description',
        'duration_hour',
        'min_person',
        'max_person',
        'max_capacity',
        'price_per_pax',
        'is_popular',
        'is_active',
    ];

    protected $casts = [
        'duration_hour' => 'decimal:1',
        'min_person' => 'integer',
        'max_person' => 'integer',
        'max_capacity' => 'integer',
        'price_per_pax' => 'decimal:2',
        'is_popular' => 'boolean',
        'is_active' => 'boolean',
    ];

    /**
     * Get the bookings for the package.
     *
     * @return HasMany<Booking, $this>
     */
    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'package_id');
    }
}
