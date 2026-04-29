<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Seat;
use Illuminate\Http\JsonResponse;

class SeatController extends Controller
{
    /**
     * Get all active seats.
     */
    public function index(): JsonResponse
    {
        $activeOrderStatuses = ['pending', 'confirmed', 'preparing', 'ready'];

        // Fetch all active seats, checking if they are currently occupied
        $seats = Seat::where('is_active', true)
            ->withExists(['orderSeats as is_occupied' => function ($query) use ($activeOrderStatuses) {
                $query->whereHas('order', function ($q) use ($activeOrderStatuses) {
                    $q->whereIn('status', $activeOrderStatuses);
                });
            }])
            ->orderBy('row')
            ->orderBy('number')
            ->get();

        // Transform collection to provide a clean boolean is_available
        $seats->transform(function ($seat) {
            $seat->is_available = !$seat->is_occupied;
            unset($seat->is_occupied);
            return $seat;
        });

        return response()->json([
            'status' => 'success',
            'data' => $seats,
        ]);
    }
}
