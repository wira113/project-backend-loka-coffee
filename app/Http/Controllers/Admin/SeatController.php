<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Seat;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class SeatController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('admin/seats/index', [
            'seats' => Seat::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/seats/form', [
            'seat' => null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:seats,code',
            'row' => 'required|string',
            'number' => 'required|integer',
            'section' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        Seat::create($validated);

        return redirect()->route('seats.index')->with('success', 'Seat created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Seat $seat): Response
    {
        return Inertia::render('admin/seats/form', [
            'seat' => $seat,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Seat $seat): RedirectResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:seats,code,' . $seat->id,
            'row' => 'required|string',
            'number' => 'required|integer',
            'section' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $seat->update($validated);

        return redirect()->route('seats.index')->with('success', 'Seat updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Seat $seat): RedirectResponse
    {
        $seat->delete();

        return redirect()->route('seats.index')->with('success', 'Seat deleted successfully.');
    }
}
