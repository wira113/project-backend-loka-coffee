<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\XenditService;
use App\Models\Order;
use App\Mail\OrderSuccessMail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class PaymentWebhookController extends Controller
{
    protected XenditService $xenditService;

    public function __construct(XenditService $xenditService)
    {
        $this->xenditService = $xenditService;
    }

    /**
     * Handle incoming webhooks from Xendit.
     */
    public function handleXenditWebhook(Request $request)
    {
        // 1. Validate callback token
        $callbackToken = $request->header('x-callback-token');
        if (!$this->xenditService->verifyCallbackToken($callbackToken)) {
            Log::warning('Invalid Xendit Callback Token received.');
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // 2. Parse payload
        $data = $request->all();
        Log::info('Xendit Webhook Received', ['status' => $data['status'], 'id' => $data['id'] ?? null]);

        // We specifically listen to invoice.paid or invoice.expired cases.
        // Xendit sends the invoice details directly.
        $status = $data['status'] ?? null;
        $externalId = $data['external_id'] ?? null;

        if (!$status || !$externalId) {
            return response()->json(['message' => 'Invalid payload format'], 400);
        }

        // Parse external_id back to order_id, assuming format: ORDER-{id}-{random}
        $parts = explode('-', $externalId);
        if (count($parts) < 2 || $parts[0] !== 'ORDER') {
            return response()->json(['message' => 'Unrecognized external_id'], 400);
        }

        $orderId = $parts[1];
        $order = Order::find($orderId);

        if (!$order) {
            Log::error("Order not found from Xendit webhook: {$orderId}");
            return response()->json(['message' => 'Order not found'], 404);
        }

        // 3. Update Order status based on Xendit status
        if ($status === 'PAID' || $status === 'SETTLED') {
            $order->update([
                'payment_status' => 'paid',
                'status' => 'confirmed' // Assuming paid makes it confirmed
            ]);
            Log::info("Order {$orderId} marked as PAID via Xendit");

            // Kirim email notifikasi sukses
            $order->load(['items.product', 'user']);
            $email = $order->user?->email;

            if ($email) {
                Log::info('Xendit Webhook: Sending success email', [
                    'order_id' => $order->id,
                    'email' => $email
                ]);

                try {
                    Mail::to($email)->send(new OrderSuccessMail($order));
                    Log::info('Xendit Webhook: Success email sent', ['order_id' => $order->id]);
                } catch (\Exception $e) {
                    Log::error('Xendit Webhook: Failed to send success email', [
                        'order_id' => $order->id,
                        'error' => $e->getMessage()
                    ]);
                }
            } else {
                Log::warning('Xendit Webhook: No email found for order', ['order_id' => $order->id]);
            }

        } elseif ($status === 'EXPIRED') {
            $order->update([
                'payment_status' => 'expired',
                'status' => 'cancelled' // Or however we handle expired
            ]);
            Log::info("Order {$orderId} EXPIRED via Xendit");
        }

        return response()->json(['message' => 'Webhook handled successfully'], 200);
    }
}
