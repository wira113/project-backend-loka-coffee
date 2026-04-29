<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class XenditController extends Controller
{
    public function webhook(Request $request)
    {
        $callbackToken = $request->header('x-callback-token');
        if ($callbackToken !== config('services.xendit.callback_token')) {
            return response()->json([
                'message' => 'Invalid callback token',
            ], 401);
        }

        $data = $request->all();

        $order = Order::where('id', $data['external_id'])->first();
        if (!$order) {
            return response()->json([
                'message' => 'Order not found',
            ], 404);
        }
        $order->update([
            'payment_status' => $data['status'],
            'status' => $data['status'],
        ]);

        return response()->json([
            'message' => 'Order updated successfully',
        ]);
    }
}
