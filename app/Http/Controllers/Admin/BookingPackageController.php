<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class BookingPackageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('admin/booking-packages/index', [
            'bookingPackages' => BookingPackage::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/booking-packages/form', [
            'bookingPackage' => null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'label' => 'required|string',
            'description' => 'nullable|string',
            'duration_hour' => 'required|numeric',
            'min_person' => 'required|integer',
            'max_person' => 'required|integer',
            'max_capacity' => 'required|integer',
            'price_per_pax' => 'required|numeric',
            'is_popular' => 'boolean',
            'is_active' => 'boolean',
        ]);

        BookingPackage::create($validated);

        return redirect()->route('booking-packages.index')->with('success', 'Booking Package created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BookingPackage $bookingPackage): Response
    {
        return Inertia::render('admin/booking-packages/form', [
            'bookingPackage' => $bookingPackage,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, BookingPackage $bookingPackage): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'label' => 'required|string',
            'description' => 'nullable|string',
            'duration_hour' => 'required|numeric',
            'min_person' => 'required|integer',
            'max_person' => 'required|integer',
            'max_capacity' => 'required|integer',
            'price_per_pax' => 'required|numeric',
            'is_popular' => 'boolean',
            'is_active' => 'boolean',
        ]);

        $bookingPackage->update($validated);

        return redirect()->route('booking-packages.index')->with('success', 'Booking Package updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BookingPackage $bookingPackage): RedirectResponse
    {
        $bookingPackage->delete();

        return redirect()->route('booking-packages.index')->with('success', 'Booking Package deleted successfully.');
    }
}
