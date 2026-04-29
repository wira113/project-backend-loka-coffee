<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductReview;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class ProductReviewController extends Controller
{
    /**
     * Get list of products that the authenticated user can review.
     * Only products from paid orders that haven't been reviewed yet.
     */
    public function reviewableProducts(Request $request): JsonResponse
    {
        $user = $request->user();

        // 1. Ambil semua product_id unik dari order yang sudah PAID
        $purchasedItems = Order::where('user_id', $user->id)
            ->where('payment_status', 'paid')
            ->with(['items.product.images'])
            ->get()
            ->flatMap(fn ($order) => $order->items)
            ->filter(fn ($item) => $item->product !== null);

        // 2. Filter produk yang belum direview oleh user ini
        $alreadyReviewedIds = ProductReview::where('user_id', $user->id)
            ->pluck('product_id')
            ->toArray();

        $reviewable = $purchasedItems
            ->filter(fn ($item) => !in_array($item->product_id, $alreadyReviewedIds))
            ->map(fn ($item) => [
                'product_id' => $item->product_id,
                'product_name' => $item->product->name, // Gunakan nama asli dari tabel produk agar konsisten
                'product_slug' => $item->product->slug,
                'product_image' => $item->product->images->first()?->url,
            ])
            ->unique('product_id') // Satu ulasan per produk (bukan per item order)
            ->values();

        // 3. Produk yang sudah direview
        $reviewed = ProductReview::where('user_id', $user->id)
            ->with(['product.images'])
            ->latest()
            ->get()
            ->map(fn ($review) => [
                'review_id'    => $review->id,
                'product_id'   => $review->product_id,
                'product_name' => $review->product?->name,
                'product_slug' => $review->product?->slug,
                'product_image' => $review->product?->images->first()?->url,
                'rating'       => $review->rating,
                'comment'      => $review->comment,
                'created_at'   => $review->created_at?->toIso8601String(),
            ]);

        return response()->json([
            'status' => 'success',
            'data' => [
                'reviewable' => $reviewable,
                'reviewed'   => $reviewed,
            ],
        ]);
    }

    /**
     * Store a new product review.
     * User must have purchased the product in a paid order.
     */
    public function store(Request $request, string $slug): JsonResponse
    {
        $product = Product::where('slug', $slug)->first();

        if (!$product) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Product not found.',
            ], 404);
        }

        $user = $request->user();

        // Validasi: user harus sudah membeli produk ini dari order yang paid
        $hasPurchased = Order::where('user_id', $user->id)
            ->where('payment_status', 'paid')
            ->whereHas('items', fn ($q) => $q->where('product_id', $product->id))
            ->exists();

        if (!$hasPurchased) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Anda hanya dapat mereview produk yang sudah pernah Anda beli.',
            ], 403);
        }

        // Validasi: user belum pernah mereview produk ini
        $alreadyReviewed = ProductReview::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->exists();

        if ($alreadyReviewed) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Anda sudah memberikan ulasan untuk produk ini.',
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'rating'  => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors(),
            ], 422);
        }

        $review = ProductReview::create([
            'product_id' => $product->id,
            'user_id'    => $user->id,
            'rating'     => $request->rating,
            'comment'    => $request->comment,
        ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'Review submitted successfully.',
            'data'    => [
                'id'         => $review->id,
                'rating'     => $review->rating,
                'comment'    => $review->comment,
                'user'       => ['name' => $user->name],
                'created_at' => $review->created_at->toIso8601String(),
            ],
        ], 201);
    }
}
