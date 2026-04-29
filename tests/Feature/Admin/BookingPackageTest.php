<?php

use App\Models\BookingPackage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => 'admin']);
});

test('admin can see booking packages index page', function () {
    BookingPackage::factory()->count(3)->create();

    $this->actingAs($this->admin)
        ->get(route('booking-packages.index'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/booking-packages/index')
            ->has('bookingPackages', 3)
        );
});

test('guest cannot see booking packages index page', function () {
    $this->get(route('booking-packages.index'))
        ->assertRedirect(route('login'));
});

test('non-admin user cannot see booking packages index page', function () {
    $user = User::factory()->create(['role' => 'user']);

    $this->actingAs($user)
        ->get(route('booking-packages.index'))
        ->assertStatus(403);
});
