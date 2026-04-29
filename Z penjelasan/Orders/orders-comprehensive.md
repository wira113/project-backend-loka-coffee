# 📦 Orders Management System

> [!TIP]
> **Deskripsi Umum:**
> Orders adalah sistem manajemen pesanan/transaksi di Loka Coffee. Mencakup seluruh lifecycle order dari create, payment, fulfillment, hingga completion. Terintegrasi dengan payment gateway, inventory, dan delivery tracking.

---

## 📦 Data Structures (Models)

### **Order Model**

```php
class Order extends Model
{
    protected $fillable = [
        'user_id',              // Customer yang order (nullable untuk guest)
        'discount_id',          // Kode diskon (optional)
        'order_number',         // Unique order number (ORD-2024-001)
        'status',               // pending, confirmed, preparing, ready, completed, cancelled
        'payment_status',       // pending, completed, failed
        'subtotal',             // Total sebelum diskon & tax
        'discount_amount',      // Jumlah diskon (auto-calc dari discount)
        'tax',                  // PPN/Tax (auto-calc 10% dari subtotal)
        'final_total',          // Grand total setelah diskon & tax
        'delivery_type',        // pickup atau delivery
        'delivery_address',     // Alamat delivery (jika delivery)
        'phone_number',         // Customer phone
        'notes',                // Special request / catatan
        'completed_at',         // Timestamp saat order completed
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'tax' => 'decimal:2',
        'final_total' => 'decimal:2',
        'completed_at' => 'datetime',
    ];

    // Relationships
    public function user(): BelongsTo { ... }              // Customer
    public function items(): HasMany { ... }              // Order items
    public function discount(): BelongsTo { ... }         // Applied discount
    public function orderSeats(): HasMany { ... }         // Selected seats
    public function payment(): HasOne { ... }             // Payment info
}
```

### **OrderItem Model (Line Items)**

```php
class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'product_id',
        'quantity',
        'price',                // Price at time of order
        'subtotal',             // quantity × price
    ];

    public function order(): BelongsTo { ... }
    public function product(): BelongsTo { ... }
    public function toppings(): HasMany { ... }           // Order item toppings
}
```

### **OrderItemTopping Model**

```php
class OrderItemTopping extends Model
{
    protected $fillable = [
        'order_item_id',
        'topping_id',
        'price',
    ];
}
```

---

## 🔧 Order Lifecycle & Status Flow

### **Complete Order Journey**

```
1. PENDING
   - Customer add items to cart
   - Select delivery type, address, notes
   - Proceed to payment
   ↓

2. CONFIRMED (Payment successful)
   - Payment verified via webhook
   - Order ready for kitchen
   - Admin see order in dashboard
   ↓

3. PREPARING
   - Kitchen start preparing order
   - Admin update status manually
   ↓

4. READY
   - Order prepared
   - Pickup ready OR ready for delivery
   - Notify customer: "Your order is ready!"
   ↓

5. COMPLETED
   - Pickup: Customer pickup order
   - Delivery: Rider deliver & confirm
   - Order completed, marked as fulfilled
   ↓

CANCELLED (dapat terjadi di mana saja sebelum completed)
   - Customer request cancel
   - Kitchen too busy to handle
   - Payment failed & customer don't retry
   - Refund money if payment done
```

---

## 💰 Price Calculation Logic

### **Calculation Breakdown**

```
1. Subtotal = Sum of (item.quantity × item.price for all items)
   Example: 
   - 2 × Latte (Rp 50.000) = Rp 100.000
   - 1 × Croissant (Rp 35.000) = Rp 35.000
   - Subtotal = Rp 135.000

2. Apply Discount (optional)
   discount_amount = Min(subtotal × discount_rate, max_discount_cap)
   Example:
   - Discount code: 15% off, max Rp 20.000
   - discount_amount = Min(135.000 × 15%, 20.000) = Rp 20.000

3. Calculate Tax (PPN 10%)
   tax = (subtotal - discount_amount) × 10%
   Example:
   - tax = (135.000 - 20.000) × 10% = Rp 11.500

4. Final Total
   final_total = (subtotal - discount_amount) + tax
   Example:
   - final_total = (135.000 - 20.000) + 11.500 = Rp 126.500
```

---

## 📊 Order Data Flow

### **Create Order (Frontend)**

```php
public function storeOrder(Request $request)
{
    $validated = $request->validate([
        'items' => 'required|array',
        'items.*.product_id' => 'required|exists:products,id',
        'items.*.quantity' => 'required|integer|min:1',
        'items.*.toppings' => 'nullable|array',
        'discount_code' => 'nullable|exists:discounts,code',
        'delivery_type' => 'required|in:pickup,delivery',
        'delivery_address' => 'required_if:delivery_type,delivery|string',
        'phone_number' => 'required|string|max:20',
        'notes' => 'nullable|string',
    ]);

    DB::transaction(function () use ($validated) {
        // 1. Calculate order total
        $subtotal = $this->calculateSubtotal($validated['items']);
        $discount = $this->applyDiscount($validated['discount_code'], $subtotal);
        $tax = ($subtotal - $discount) * 0.1;
        $total = $subtotal - $discount + $tax;

        // 2. Create order
        $order = Order::create([
            'user_id' => auth()->id(),
            'order_number' => $this->generateOrderNumber(),
            'status' => 'pending',
            'payment_status' => 'pending',
            'subtotal' => $subtotal,
            'discount_amount' => $discount,
            'tax' => $tax,
            'final_total' => $total,
            'delivery_type' => $validated['delivery_type'],
            'delivery_address' => $validated['delivery_address'],
            'phone_number' => $validated['phone_number'],
            'notes' => $validated['notes'],
        ]);

        // 3. Create order items
        foreach ($validated['items'] as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'price' => $product->price,
                'subtotal' => $item['quantity'] * $product->price,
            ]);
        }

        // 4. Create payment invoice on Xendit
        $this->createPaymentInvoice($order);

        return $order;
    });
}
```

---

## 🎯 Order Admin Features

### **Order Index (Dashboard)**
- Query: `Order::with(['user', 'items.product', 'discount'])->latest()->get()`
- Table columns: order_number, customer, items_count, total, status, payment_status, created_at, actions
- Filters: by status, by payment_status, by date range
- Search: by order_number, customer_name, phone
- Batch actions: status update, print receipt, export PDF

### **Order Show (Detail View)**
- Display all order information
- Order items list dengan product names & prices
- Customer info
- Delivery info (address, type)
- Payment info & proof
- Status timeline (created → confirmed → preparing → ready → completed)
- Notes from customer & admin

### **Order Edit (Admin Updates)**
- Update status: pending → confirmed → preparing → ready → completed
- Add admin notes
- Update delivery address if needed (pickup → delivery change)
- Manual discount adjustment (if needed)

### **Order Fulfillment (Kitchen)**
- Show pending/preparing orders
- Update status as progress
- Mark ready when completed
- Print kitchen receipt

---

## 📊 Analytics & Reporting

### **Order Metrics**
```
Today:
- Total orders: 45
- Total revenue: Rp 3.250.000
- Avg order value: Rp 72.222
- Fulfillment rate: 89% (40/45 completed)

This Month:
- Total orders: 1.235
- Total revenue: Rp 89.550.000
- Top product: Espresso (450 orders)
- Popular time: 12:00-14:00 (peak hour)
```

---

## 🔐 Authorization

- **View Own Orders**: Authenticated customer (customer can only see own)
- **View All Orders**: Admin only
- **Create Order**: Authenticated customer + Guest
- **Edit/Update Status**: Admin only
- **Cancel Order**: Customer (own order) + Admin

---

## 📧 Notifications

```php
// Order confirmed (payment done)
Mail::send(new OrderConfirmedMail($order));

// Order ready for pickup
Mail::send(new OrderReadyMail($order));

// Order on the way (delivery)
Mail::send(new OrderOnTheWayMail($order));

// Order completed
Mail::send(new OrderCompletedMail($order));

// Order cancelled
Mail::send(new OrderCancelledMail($order));
```

---

## ⚠️ Edge Cases & Considerations

1. **Quantity Validation**: 
   - Prevent zero quantity items
   - Prevent negative quantities (XSS attack)

2. **Price Lock**:
   - Store product price at time of order (not current price)
   - Prevent price change from affecting historical orders

3. **Concurrent Orders**:
   - Multiple concurrent checkout → possible race condition
   - Solution: Database transaction + inventory lock

4. **Delivery Address Validation**:
   - Validate address format
   - Check if within delivery radius
   - Show delivery fee based on distance

5. **Order Expiry**:
   - Auto-cancel if payment not received within 30 min
   - Cron job: `Order::where('status', 'pending')->where('created_at', '<', now()->subMinutes(30))->delete()`

6. **Refund Policy**:
   - Can refund if order not yet prepared
   - Cannot refund if already completed
   - Refund goes back to original payment method

---

## 🎨 UI/UX Best Practices

1. **Order Tracking**: Customer dapat track order status real-time
2. **Receipt**: Generate printable/downloadable receipt
3. **Estimated Time**: Show ETA for pickup/delivery
4. **Order History**: Customer dapat lihat past orders
5. **Reorder**: Quick button untuk reorder dari sebelumnya
6. **Payment Status Clarity**: Show clear badge untuk payment status
