<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Services\XenditService;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        request()->validate([
            'customer_name' => 'nullable',
            'customer_email' => 'required',
            'customer_phone' => 'required',
            'order_type' => 'nullable|in:dine_in,takeaway,delivery',
            'seat_ids' => 'nullable|array',
            'seat_ids.*' => 'string',
            'items.*.id' => 'required',
            'items.*.quantity' => 'required',
            'items.*.price' => 'required',
            'total_price' => 'required',
            'items.*.notes' => 'nullable',
            'discount_amount' => 'nullable',
        ]);
        $order = Order::create([
            'user_id' => $request->user()->id,
            'customer_name' => $request->customer_name,
            'customer_email' => $request->customer_email,
            'customer_phone' => $request->customer_phone,
            'items' => $request->items,
            'total_price' => "0",
            'subtotal' => $request->total_price,
            'tax_amount' => "0",
            'service_fee' => "0",
            'grand_total' => "0",
            'order_type' => $request->order_type ?? 'delivery',
            'delivery_address' => "",
            'payment_method' => 'cash',
            'payment_status' => 'unpaid',
            'status' => 'pending',
            'discount_amount' => $request->discount_amount,
        ]);

        if ($request->has('seat_ids') && is_array($request->seat_ids) && in_array($request->order_type, ['dine_in', 'dine-in'])) {
            foreach ($request->seat_ids as $seatIdentifier) {
                // Cek apakah berupa numerik (ID dari database) atau string (misalnya "B1")
                if (is_numeric($seatIdentifier)) {
                    $seat = \App\Models\Seat::find($seatIdentifier);
                } else {
                    preg_match('/([a-zA-Z]+)(\d+)/', $seatIdentifier, $matches);
                    $row = strtoupper($matches[1] ?? substr($seatIdentifier, 0, 1) ?: 'A');
                    $number = (int) ($matches[2] ?? preg_replace('/\D/', '', $seatIdentifier) ?: 0);

                    $seat = \App\Models\Seat::firstOrCreate(
                        ['code' => $seatIdentifier],
                        [
                            'row' => $row,
                            'number' => $number,
                            'section' => 'dalam ruangan',
                            'is_active' => true
                        ]
                    );
                }

                if ($seat) {
                    $order->orderSeats()->create([
                        'seat_id' => $seat->id,
                    ]);
                }
            }
        }
        $totalammount = 0;
        foreach ($request->items as $item) {
            $totalammount += $item['price'] * $item['quantity'];
            $product = Product::find($item['id']);
            $order->items()->create([
                'product_id' => $product->id,
                'product_name' => $product->name,
                'variant_name' => $product->name,
                'quantity' => $item['quantity'],
                'unit_price' => $item['price'],
                'subtotal' => $item['price'] * $item['quantity'],
                'notes' => $item['notes'],
            ]);
        }
        $order->total_price = $totalammount;
        $order->grand_total = $totalammount - $request->discount_amount;
        $order->save();

        $frontendUrl = rtrim(config('app.frontend_url', 'http://localhost:8080'), '/');
        $successUrl = $frontendUrl . '/profile';
        $failureUrl = $frontendUrl . '/profile';

        $xenditService = new XenditService();
        $invoice = $xenditService->createInvoice($order, $successUrl, $failureUrl);
        $order->update([
            'payment_id' => $invoice['id'],
            'payment_url' => $invoice['invoice_url'],
        ]);

        return response()->json([
            'message' => 'Order created successfully',
            'data' => $order,
            'payment_url' => $invoice['invoice_url'],
        ]);

    }
}
