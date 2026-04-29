<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductCatalogController;
use App\Http\Controllers\Api\SeatController;
use App\Http\Controllers\Api\XenditController;
use App\Http\Controllers\Api\VoucherController;
use App\Http\Controllers\Api\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/bookings/packages', [BookingController::class, 'index']);
Route::post('/bookings', [BookingController::class, 'store']);

Route::get('/catalog/products', [ProductCatalogController::class, 'index']);
Route::get('/catalog/products/{slug}', [ProductCatalogController::class, 'show']);
Route::get('/seats', [SeatController::class, 'index']);
Route::get('/blog', [BlogController::class, 'index']);
Route::get('/blog/{slug}', [BlogController::class, 'show']);
Route::post('/xendit/webhook', [XenditController::class, 'webhook']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/voucher/validate', [VoucherController::class, 'validateVoucher']);
    Route::get('/me', [AuthController::class, 'profile']);
    Route::post('/me/update', [ProfileController::class, 'update']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/checkout', [OrderController::class, 'store']);
    Route::get('/me/reviewable-products', [\App\Http\Controllers\Api\ProductReviewController::class, 'reviewableProducts']);
    Route::post('/catalog/products/{slug}/reviews', [\App\Http\Controllers\Api\ProductReviewController::class, 'store']);
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
