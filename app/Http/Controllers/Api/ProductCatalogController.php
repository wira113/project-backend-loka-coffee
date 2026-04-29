<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProductCatalogController extends Controller
{
    /**
     * Get a list of products with filters, search, and sorting.
     */
    public function index(Request $request): JsonResponse
    {
        // Retrieve query parameters
        $search = $request->input('search');
        $filters = $request->input('filter', []); // Expecting format like ?filter[category_id]=1&filter[is_available]=1
        $sort = $request->input('sort', '-created_at'); // default sort is newest

        // Build the query using Scopes from Model
        $productsQuery = Product::with(['category', 'images', 'variants', 'toppings', 'reviews.user'])
            ->search($search)
            ->filter($filters)
            ->sort($sort)
            ->paginate($request->input('per_page', 12))
            ->withQueryString(); // Keep parameters for pagination links

        // Use Resource Collection to format data (returns array with meta and links)
        $productResource = ProductResource::collection($productsQuery)->response()->getData(true);

        // Fetch available categories to populate frontend filters.
        // Note: The product table does not have a "Brand" relation in the schema, 
        // so we are only supplying categories and availability.
        $categories = Category::select('id', 'name', 'slug')->get();

        return response()->json([
            'status' => 'success',
            'filters' => [
                'categories' => $categories,
                'availability' => [
                    ['value' => true, 'label' => 'In Stock'],
                    ['value' => false, 'label' => 'Out of Stock'],
                ],
                'price' => [
                    'min' => Product::min('base_price') ?? 0,
                    'max' => Product::max('base_price') ?? 0,
                ],
            ],
            'products' => $productResource,
        ]);
    }

    /**
     * Get details for a specific product by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $product = Product::with(['category', 'images', 'variants', 'toppings', 'reviews.user'])->where('slug', $slug)->first();

        if (!$product) {
            return response()->json([
                'status' => 'error',
                'message' => 'Product not found.'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => new ProductResource($product),
        ]);
    }
}
