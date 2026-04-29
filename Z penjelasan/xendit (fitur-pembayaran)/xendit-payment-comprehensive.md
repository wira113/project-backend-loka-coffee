# 💳 Xendit Payment Gateway Integration

> [!TIP]
> **Deskripsi Umum:**
> Xendit Integration adalah sistem payment gateway untuk memproses pembayaran order dan booking di Loka Coffee. Mendukung multiple payment methods (Credit Card, Bank Transfer, E-wallet) dengan webhook untuk real-time payment confirmation.

---

## 📦 Payment Flow Architecture

### **Complete Payment Lifecycle**

```
┌─────────────────────────────────────────────────────────────┐
│ 1. CUSTOMER CHECKOUT                                        │
│    - Add items to cart → Review total → Proceed to payment  │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. CREATE INVOICE ON XENDIT                                 │
│    - Send: amount, customer info, items, callback URL       │
│    - Receive: invoice_id, payment_url, expiry               │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. REDIRECT TO XENDIT PAYMENT PAGE                          │
│    - Customer input payment method (CC, BNI, OVO, etc)      │
│    - Complete payment on Xendit hosted page                 │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. XENDIT PROCESSES PAYMENT                                 │
│    - Debit customer account / charge card                   │
│    - Update invoice status: pending → paid / failed         │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. WEBHOOK CALLBACK (Real-time)                             │
│    - Xendit POST to webhook endpoint                        │
│    - Send: invoice_id, status, payment_method, amount       │
│    - Verify webhook signature for security                  │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. UPDATE ORDER STATUS                                      │
│    - If webhook status=paid → Order.status = confirmed      │
│    - If webhook status=failed → Order.status = pending      │
│    - Send customer confirmation email                       │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. ORDER FULFILLED                                          │
│    - Customer receive order                                 │
│    - Update Order.status = completed                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Implementation Details

### **Xendit Configuration**

```php
// config/xendit.php
return [
    'api_key' => env('XENDIT_API_KEY'),
    'secret_key' => env('XENDIT_SECRET_KEY'),
    'webhook_token' => env('XENDIT_WEBHOOK_TOKEN'),
    'callback_url' => env('APP_URL') . '/webhooks/xendit',
    'return_url' => env('APP_URL') . '/payment/success',
];
```

### **Create Invoice (Frontend to Backend)**

```php
// OrderController@checkout
public function createPaymentInvoice(Order $order)
{
    $xenditClient = new Xendit();
    
    $invoiceData = [
        'external_id' => 'order-' . $order->id . '-' . time(),
        'amount' => (int) $order->final_total,  // In Rupiah
        'payer_email' => $order->user->email,
        'description' => 'Order from Loka Coffee - Order #' . $order->id,
        'items' => $order->items->map(fn($item) => [
            'name' => $item->product->name,
            'quantity' => $item->quantity,
            'price' => (int) $item->price,
        ])->toArray(),
        'fees' => [],
        'callback_url' => config('xendit.callback_url'),
        'return_url' => config('xendit.return_url') . '?order_id=' . $order->id,
        'expires_at' => now()->addMinutes(30)->toIso8601String(),
    ];

    $response = $xenditClient->createInvoice($invoiceData);
    
    // Save payment info
    $order->update([
        'payment_status' => 'pending',
        'xendit_invoice_id' => $response['id'],
        'xendit_payment_url' => $response['invoice_url'],
    ]);
    
    return response()->json([
        'success' => true,
        'payment_url' => $response['invoice_url'],
    ]);
}
```

### **Webhook Handler**

```php
// app/Http/Controllers/WebhookController.php
public function handleXenditWebhook(Request $request)
{
    // Verify webhook signature for security
    $signature = $request->header('X-Xendit-Callback-Verification');
    $token = config('xendit.webhook_token');
    
    if ($signature !== hash('sha256', $request->getContent() . $token)) {
        return response()->json(['error' => 'Invalid signature'], 401);
    }

    $data = $request->json()->all();
    
    // Find order by xendit invoice ID
    $order = Order::where('xendit_invoice_id', $data['external_id'])->firstOrFail();
    
    // Update based on payment status
    if ($data['status'] === 'PAID') {
        $order->update([
            'payment_status' => 'completed',
            'payment_method' => $data['payment_method'],
            'status' => 'confirmed',
        ]);
        
        // Send confirmation email
        Mail::send(new OrderConfirmedMail($order));
        
        // Trigger fulfillment process
        ProcessOrderJob::dispatch($order);
        
    } elseif ($data['status'] === 'FAILED') {
        $order->update([
            'payment_status' => 'failed',
            'payment_error' => $data['failure_reason'] ?? null,
        ]);
        
        // Send retry email
        Mail::send(new PaymentFailedMail($order));
    }
    
    return response()->json(['success' => true]);
}
```

---

## 📊 Payment Methods Supported

### **Bank Transfer (VA - Virtual Account)**
```
Customer receives unique bank account number:
- BNI Virtual Account: 1234567890123
- BRI Virtual Account: 4567890123456
- Mandiri Virtual Account: 9876543210987

Process:
1. Customer transfer to provided VA
2. Bank confirms transfer to Xendit
3. Xendit webhook confirms payment
4. Order automatically confirmed
```

### **Credit/Debit Card**
```
- Visa, Mastercard, American Express
- 3D Secure (OTP) for authentication
- Stored token for recurring payment (future)
```

### **E-Wallet**
```
- OVO, DANA, LinkAja, Gopay
- Instant payment & confirmation
- Mobile-friendly checkout
```

### **BNPL (Buy Now Pay Later)**
```
- Akulaku, Kredivo (future integration)
- Split payment into installments
- Interest-free options
```

---

## 💾 Database Schema

### **Order Payment Fields**

```php
// Payments table migration
Schema::create('payments', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->constrained();
    $table->string('xendit_invoice_id')->unique();
    $table->string('payment_status')->default('pending'); // pending, completed, failed
    $table->string('payment_method')->nullable(); // CC, BANK_TRANSFER, OVO, etc
    $table->decimal('amount', 12, 2);
    $table->timestamp('paid_at')->nullable();
    $table->string('xendit_reference_id')->nullable();
    $table->json('webhook_data')->nullable();
    $table->text('error_message')->nullable();
    $table->timestamps();
});
```

---

## 🔐 Security Considerations

### **Webhook Signature Verification**
```php
// Verify sebelum process webhook
$signature = $request->header('X-Xendit-Callback-Verification');
$expected = hash('sha256', $request->getContent() . $webhookToken);
if ($signature !== $expected) {
    return response()->json(['error' => 'Invalid signature'], 401);
}
```

### **HTTPS Only**
- All Xendit API calls over HTTPS
- Webhook endpoint must be HTTPS
- Sensitive data (API keys) in .env

### **Amount Verification**
```php
// Verify amount sebelum confirm payment
$expectedAmount = $order->final_total;
$receivedAmount = $webhook['amount'];
if ($expectedAmount != $receivedAmount) {
    throw new PaymentAmountMismatchException();
}
```

### **Webhook Idempotency**
```php
// Prevent duplicate processing
if ($order->payment_status === 'completed') {
    // Already processed, return success silently
    return response()->json(['success' => true]);
}
```

---

## 🎯 Frontend Integration

### **Checkout Page Flow**
```
1. Show order summary
   - Items, quantities, subtotal
   - Discount applied
   - Shipping fee
   - Grand total

2. Payment method selection
   - Radio buttons: Bank Transfer | Credit Card | E-Wallet
   - Show available options based on amount

3. Customer info form (if not logged in)
   - Email, phone, name
   - Billing address

4. "Pay Now" button
   - Calls backend createPaymentInvoice()
   - On success: Redirect to Xendit checkout page
   - On error: Show error message

5. After payment on Xendit:
   - Success redirect to /payment/success?order_id=123
   - Show "Payment confirmed" message
   - Show order detail
   - Link to track order
```

---

## 📧 Email Notifications

```php
// Order confirmed email
Mail::send(new OrderConfirmedMail($order));
// Content: Order ID, items, total, delivery address, estimated time

// Payment failed email
Mail::send(new PaymentFailedMail($order));
// Content: Failed reason, link to retry payment

// Payment pending reminder (after 24h)
Queue::later(now()->addDay(), PaymentPendingReminderJob::dispatch($order));
```

---

## 🐛 Error Handling

### **Common Errors & Handling**

```php
// Insufficient funds
if ($response['failure_code'] === 'INSUFFICIENT_FUNDS') {
    $order->payment_error = 'Insufficient funds on your account';
}

// Card declined
if ($response['failure_code'] === 'CARD_DECLINED') {
    $order->payment_error = 'Your card was declined. Try another payment method';
}

// Timeout/Network error
if ($error instanceof ConnectionException) {
    // Retry webhook with exponential backoff
    Queue::later(now()->addMinutes(5), ProcessWebhookJob::dispatch($data));
}

// Invoice expired
if (now() > $order->xendit_invoice_expires_at) {
    $order->payment_status = 'expired';
    // Ask customer to create new payment
}
```

---

## 📈 Reporting & Analytics

### **Payment Metrics**
```
- Total revenue (sum of paid invoices)
- Payment success rate (paid / created)
- Average payment time (time from creation to paid)
- Failed payment reasons distribution
- Popular payment method (VA, CC, E-wallet)
```

### **Revenue Tracking**
```php
Order::where('payment_status', 'completed')
    ->whereBetween('paid_at', [$start, $end])
    ->sum('final_total')  // Total revenue
```

---

## 🔄 Handling Edge Cases

### **1. Webhook Retry Logic**
```
Xendit retries webhook for 7 days if no response
- Retry intervals: 1min, 5min, 30min, 2h, 1d, 2d, 3d
- Should idempotent handle (already processed check)
```

### **2. Payment Expiry**
```
Default expiry: 30 minutes
After expiry, customer needs to create new payment
Frontend check: If expires_at < now(), show "Payment expired" button
```

### **3. Refund Process** (Future)
```
Customer request refund → Admin approve → Create refund via Xendit API
Xendit process refund to customer's original payment method
Webhook confirm refund → Update order.status = refunded
```

---

## 🎨 Best Practices

1. **Store webhook data**: Keep webhook response for audit trail
2. **Graceful degradation**: If Xendit API down, queue payments for retry
3. **Customer feedback**: Show clear error messages for failed payments
4. **PCI Compliance**: Never store full card details (Xendit handles)
5. **Test thoroughly**: Use Xendit sandbox for testing
