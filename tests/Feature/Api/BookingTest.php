<?php

use App\Models\BookingPackage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('can list active booking packages', function () {
    BookingPackage::factory()->count(3)->create(['is_active' => true]);
    BookingPackage::factory()->create(['is_active' => false]);

    $response = $this->getJson('/api/bookings/packages');

    $response->assertStatus(200)
        ->assertJsonCount(3, 'data');
});

test('can create a booking', function () {
    $package = BookingPackage::factory()->create([
        'min_person' => 2,
        'max_person' => 10,
        'price_per_pax' => 100000,
    ]);

    $data = [
        'package_id' => $package->id,
        'customer_name' => 'John Doe',
        'customer_email' => 'john@example.com',
        'customer_phone' => '081234567890',
        'booking_date' => now()->addDays(2)->format('Y-m-d'),
        'booking_time' => '10:00',
        'num_persons' => 5,
        'notes' => 'Looking forward to it!',
    ];

    $response = $this->postJson('/api/bookings', $data);

    $response->assertStatus(201)
        ->assertJsonPath('status', 'success');

    expect((float) $response->json('data.total_price'))->toBe(500000.0);

    $this->assertDatabaseHas('bookings', [
        'customer_name' => 'John Doe',
        'total_price' => 500000,
    ]);
});

test('validation fails if num_persons is outside package constraints', function () {
    $package = BookingPackage::factory()->create([
        'min_person' => 5,
        'max_person' => 10,
    ]);

    $data = [
        'package_id' => $package->id,
        'customer_name' => 'John Doe',
        'customer_email' => 'john@example.com',
        'customer_phone' => '081234567890',
        'booking_date' => now()->addDays(2)->format('Y-m-d'),
        'booking_time' => '10:00',
        'num_persons' => 3, // Too few
    ];

    $response = $this->postJson('/api/bookings', $data);

    $response->assertStatus(422)
        ->assertJsonPath('status', 'error');
});
