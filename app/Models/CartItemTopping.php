<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class CartItemTopping extends Pivot
{
    protected $table = 'cart_item_toppings';

    /**
     * Get the cart item associated with the topping.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<CartItem, $this>
     */
    public function cartItem()
    {
        return $this->belongsTo(CartItem::class);
    }

    /**
     * Get the topping associated with the cart item.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<ProductTopping, $this>
     */
    public function topping()
    {
        return $this->belongsTo(ProductTopping::class, 'topping_id');
    }
}
