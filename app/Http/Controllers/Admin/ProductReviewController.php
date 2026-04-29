<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\ProductReview;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductReviewController extends Controller
{
    /**
     * Display a listing of product reviews.
     */
    public function index(Request $request): Response
    {
        $query = ProductReview::with(['user', 'product.category'])
            ->latest();

        if ($request->has('category') && $request->category !== 'all') {
            $query->whereHas('product.category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        $reviews = $query->get()->map(function ($review) {
            return [
                'id' => $review->id,
                'user_name' => $review->user?->name,
                'product_name' => $review->product?->name,
                'category_name' => $review->product?->category?->name,
                'rating' => $review->rating,
                'comment' => $review->comment,
                'created_at' => $review->created_at->format('d M Y H:i'),
            ];
        });

        return Inertia::render('admin/reviews/index', [
            'reviews' => $reviews,
            'categories' => Category::select('id', 'name', 'slug')->get(),
            'filters' => $request->only(['category']),
        ]);
    }

    /**
     * Remove the specified product review from storage.
     */
    public function destroy(ProductReview $productReview): RedirectResponse
    {
        $productReview->delete();

        return redirect()->back()->with('success', 'Review deleted successfully.');
    }
}
