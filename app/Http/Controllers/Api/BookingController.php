<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\BookingPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BookingController extends Controller
{
    /**
     * List all active booking packages.
     */
    public function index(): JsonResponse
    {
        $packages = BookingPackage::where('is_active', true)->get();

        return response()->json([
            'status' => 'success',
            'data' => $packages,
        ]);
    }

    /**
     * Store a new booking.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'package_id' => 'required|exists:booking_packages,id',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'booking_date' => 'required|date|after_or_equal:today',
            'booking_time' => 'required|string',
            'num_persons' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $package = BookingPackage::findOrFail($request->package_id);

        // Check persons constraint
        if ($request->num_persons < $package->min_person || $request->num_persons > $package->max_person) {
            return response()->json([
                'status' => 'error',
                'message' => "Number of persons must be between {$package->min_person} and {$package->max_person}.",
            ], 422);
        }

        $totalPrice = $package->price_per_pax * $request->num_persons;

        $booking = Booking::create([
            'user_id' => $request->user()?->id,
            'package_id' => $request->package_id,
            'customer_name' => $request->customer_name,
            'customer_email' => $request->customer_email,
            'customer_phone' => $request->customer_phone,
            'booking_date' => $request->booking_date,
            'booking_time' => $request->booking_time,
            'num_persons' => $request->num_persons,
            'total_price' => $totalPrice,
            'notes' => $request->notes,
            'status' => 'pending',
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Booking created successfully',
            'data' => $booking,
        ], 201);
    }
}
