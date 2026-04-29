<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Discount;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;

class VoucherController extends Controller
{
    /**
     * Validate a voucher code and return discount details.
     */
    public function validateVoucher(Request $request): JsonResponse
    {
        $request->validate([
            'code'        => 'required|string',
            'order_total' => 'required|numeric|min:0',
        ]);

        $discount = Discount::where('code', strtoupper($request->code))->first();

        if (!$discount) {
            return response()->json([
                'valid'   => false,
                'message' => 'Kode voucher tidak ditemukan.',
            ], 404);
        }

        if (!$discount->is_active) {
            return response()->json([
                'valid'   => false,
                'message' => 'Voucher ini sudah tidak aktif.',
            ], 422);
        }

        $now = Carbon::now();

        if ($discount->starts_at && $now->lt($discount->starts_at)) {
            return response()->json([
                'valid'   => false,
                'message' => 'Voucher belum berlaku.',
            ], 422);
        }

        if ($discount->expires_at && $now->gt($discount->expires_at)) {
            return response()->json([
                'valid'   => false,
                'message' => 'Voucher sudah kadaluarsa.',
            ], 422);
        }

        if ($discount->usage_limit !== null && $discount->used_count >= $discount->usage_limit) {
            return response()->json([
                'valid'   => false,
                'message' => 'Kuota penggunaan voucher ini sudah habis.',
            ], 422);
        }

        $orderTotal = (float) $request->order_total;

        if ($orderTotal < (float) $discount->min_order) {
            return response()->json([
                'valid'   => false,
                'message' => 'Minimum order untuk voucher ini adalah Rp ' . number_format($discount->min_order, 0, ',', '.'),
            ], 422);
        }

        // Hitung nilai diskon
        if ($discount->type === 'percentage') {
            $discountAmount = $orderTotal * ((float) $discount->value / 100);
            if ($discount->max_discount !== null) {
                $discountAmount = min($discountAmount, (float) $discount->max_discount);
            }
        } else {
            // fixed_amount
            $discountAmount = (float) $discount->value;
        }

        $discountAmount = min($discountAmount, $orderTotal);

        return response()->json([
            'valid'           => true,
            'message'         => 'Voucher berhasil digunakan!',
            'discount_id'     => $discount->id,
            'code'            => $discount->code,
            'type'            => $discount->type,
            'value'           => (float) $discount->value,
            'discount_amount' => round($discountAmount),
            'max_discount'    => $discount->max_discount ? (float) $discount->max_discount : null,
            'min_order'       => (float) $discount->min_order,
        ]);
    }
}
