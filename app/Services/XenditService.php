<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class XenditService
{
    protected string $secretKey;

    public function __construct()
    {
        // Using config instead of env directly as best practice
        $this->secretKey = config('services.xendit.secret_key', '');
    }

    /**
     * Create a new invoice in Xendit.
     *
     * @param \App\Models\Order $order
     * @return array
     * @throws \Exception
     */
    public function createInvoice($order, ?string $successRedirectUrl = null, ?string $failureRedirectUrl = null): array
    {
        $items = [];
        $totalItemsAmount = 0;

        foreach ($order->items as $item) {
            $price = (int) $item->unit_price;
            $quantity = (int) $item->quantity;
            $items[] = [
                'name' => $item->product_name . ($item->variant_name ? ' - ' . $item->variant_name : ''),
                'quantity' => $quantity,
                'price' => $price,
            ];
            $totalItemsAmount += ($price * $quantity);
        }

        $fees = [];
        $totalFeesAndDiscounts = 0;

        if ($order->discount_amount > 0) {
            $fees[] = [
                'type' => 'Discount',
                'value' => - (int) $order->discount_amount,
            ];
            $totalFeesAndDiscounts -= (int) $order->discount_amount;
        }
        if ($order->tax_amount > 0) {
            $fees[] = [
                'type' => 'Tax',
                'value' => (int) $order->tax_amount,
            ];
            $totalFeesAndDiscounts += (int) $order->tax_amount;
        }
        if ($order->service_fee > 0) {
            $fees[] = [
                'type' => 'Service Fee',
                'value' => (int) $order->service_fee,
            ];
            $totalFeesAndDiscounts += (int) $order->service_fee;
        }

        // Xendit amount must strictly equal total of items + fees. Avoid mismatch logic.
        $calculatedAmount = $totalItemsAmount + $totalFeesAndDiscounts;
        $amount = count($items) > 0 ? $calculatedAmount : (int) $order->grand_total;

        $payload = [
            'external_id' => 'ORDER-' . $order->id . '-' . Str::random(5),
            'amount' => $amount,
            'description' => 'Pembayaran Pesanan Loka Coffee #' . $order->id,
            'customer' => [
                'given_names' => $order->customer_name ?? $order->user->name ?? 'Pelanggan Loka Coffee',
                'email' => $order->customer_email ?? $order->user->email ?? null,
                'mobile_number' => $order->customer_phone ?? null,
            ],
        ];

        if ($successRedirectUrl) {
            $payload['success_redirect_url'] = $successRedirectUrl;
        }
        
        if ($failureRedirectUrl) {
            $payload['failure_redirect_url'] = $failureRedirectUrl;
        }

        if (count($items) > 0) {
            $payload['items'] = $items;
        }

        if (count($fees) > 0) {
            $payload['fees'] = $fees;
        }

        /*
         * Xendit uses Basic Auth with the secret key as username and empty password.
         */
        $response = Http::withBasicAuth($this->secretKey, '')
            ->post('https://api.xendit.co/v2/invoices', $payload);

        if ($response->failed()) {
            throw new \Exception('Xendit Error: ' . $response->body());
        }

        return $response->json();
    }

    /**
     * Get invoice details by ID
     */
    public function getInvoice($invoiceId)
    {
        $response = Http::withBasicAuth($this->secretKey, '')
            ->get("https://api.xendit.co/v2/invoices/{$invoiceId}");

        if ($response->failed()) {
            throw new \Exception('Xendit Error: ' . $response->body());
        }

        return $response->json();
    }

    /**
     * Verify Callback Token from Xendit Webhook
     *
     * @param string $token
     * @return bool
     */
    public function verifyCallbackToken(string $token): bool
    {
        return $token === config('services.xendit.callback_token');
    }
}
