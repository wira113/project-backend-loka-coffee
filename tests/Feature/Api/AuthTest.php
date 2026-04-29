<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('a user can register as a customer', function () {
    $response = $this->postJson('/api/register', [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'phone' => '08123456789',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $response->assertStatus(201)
        ->assertJsonStructure([
            'status',
            'message',
            'data' => [
                'user' => ['id', 'name', 'email', 'phone', 'role'],
                'token'
            ]
        ])
        ->assertJsonPath('data.user.role', 'customer');

    $this->assertDatabaseHas('users', [
        'email' => 'john@example.com',
        'role' => 'customer'
    ]);
});

test('a customer can login', function () {
    $user = User::factory()->create([
        'email' => 'customer@example.com',
        'password' => Hash::make('password123'),
        'role' => 'customer',
    ]);

    $response = $this->postJson('/api/login', [
        'email' => 'customer@example.com',
        'password' => 'password123',
    ]);

    $response->assertStatus(200)
        ->assertJsonStructure([
            'status',
            'message',
            'data' => ['user', 'token']
        ]);
});

test('an admin cannot login through customer endpoint', function () {
    $user = User::factory()->create([
        'email' => 'admin@example.com',
        'password' => Hash::make('password123'),
        'role' => 'admin',
    ]);

    $response = $this->postJson('/api/login', [
        'email' => 'admin@example.com',
        'password' => 'password123',
    ]);

    $response->assertStatus(403)
        ->assertJson([
            'status' => 'error',
            'message' => 'Access denied. Only customers can log in here.',
        ]);
});

test('authenticated user can get their profile', function () {
    $user = User::factory()->create(['role' => 'customer']);
    $token = $user->createToken('test_token')->plainTextToken;

    $response = $this->withHeader('Authorization', 'Bearer ' . $token)
        ->getJson('/api/me');

    $response->assertStatus(200)
        ->assertJsonPath('data.email', $user->email);
});

test('authenticated user can logout', function () {
    $user = User::factory()->create(['role' => 'customer']);
    $token = $user->createToken('test_token')->plainTextToken;

    $response = $this->withHeader('Authorization', 'Bearer ' . $token)
        ->postJson('/api/logout');

    $response->assertStatus(200)
        ->assertJson(['status' => 'success']);
    
    $this->assertCount(0, $user->tokens);
});
