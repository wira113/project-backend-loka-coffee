<?php


use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;

Route::redirect('/', '/login')->name('home');

// Public Blog Routes
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

// Public Product Routes
Route::get('/products', [ProductController::class, 'index'])->name('public.products.index');
Route::get('/products/{slug}', [ProductController::class, 'show'])->name('public.products.show');

// Public Cart Routes
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');

use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\BookingController;
use App\Http\Controllers\Admin\SeatController;
use App\Http\Controllers\Admin\BookingPackageController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\DiscountController;
use App\Http\Controllers\Admin\BlogPostController;

Route::prefix('admin')
    ->middleware(['auth', 'admin'])
    ->group(function () {
        Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        Route::resource('categories', CategoryController::class)->except(['show']);
        Route::resource('products', AdminProductController::class)->except(['show']);
        Route::resource('bookings', BookingController::class);
        Route::resource('seats', SeatController::class)->except(['show']);
        Route::resource('booking-packages', BookingPackageController::class)->except(['show']);
        Route::resource('orders', OrderController::class)->only(['index', 'show', 'update', 'destroy']);
        Route::resource('discounts', DiscountController::class)->except(['show']);
        Route::resource('blog-posts', BlogPostController::class);
        Route::resource('product-reviews', \App\Http\Controllers\Admin\ProductReviewController::class)->only(['index', 'destroy']);
    });


Route::post('/xendit/webhook', [\App\Http\Controllers\Api\PaymentWebhookController::class, 'handleXenditWebhook'])->name('xendit.webhook');

require __DIR__.'/settings.php';
