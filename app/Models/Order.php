<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'user_id',
        'order_type',
        'delivery_address',
        'subtotal',
        'discount_amount',
        'total_price',
        'status',
        'customer_name',
        'customer_phone',
        'payment_method',
        'payment_proof',
        'payment_id',
        'payment_url',
        'payment_status',
        'discount_id',
        'seat_type',
        'tax_amount',
        'service_fee',
        'grand_total',
        'notes',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_price' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'service_fee' => 'decimal:2',
        'grand_total' => 'decimal:2',
    ];

    /**
     * Get the user that owns the order.
     *
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the discount that applied to the order.
     *
     * @return BelongsTo<Discount, $this>
     */
    public function discount(): BelongsTo
    {
        return $this->belongsTo(Discount::class);
    }

    /**
     * Get the items for the order.
     *
     * @return HasMany<OrderItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Get the order seats for the order.
     *
     * @return HasMany<OrderSeat, $this>
     */
    public function orderSeats(): HasMany
    {
        return $this->hasMany(OrderSeat::class);
    }

    /**
     * Get the reviews for the order.
     *
     * @return HasMany<ProductReview, $this>
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }
}
