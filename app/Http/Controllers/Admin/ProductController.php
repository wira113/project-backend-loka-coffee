<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('admin/products/index', [
            'products' => Product::with(['category', 'images', 'variants'])->latest()->get(),
            'categories' => Category::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => null,
            'categories' => Category::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        \Illuminate\Support\Facades\Log::info('Storing new product', [
            'request_all' => $request->all(),
            'has_files' => $request->hasFile('images'),
        ]);

        $request->merge([
            'is_available' => $request->boolean('is_available'),
            'is_bestseller' => $request->boolean('is_bestseller'),
        ]);

        // Fix variants nested booleans if they come as strings
        if ($request->has('variants')) {
            $variants = $request->input('variants');
            foreach ($variants as $index => $variant) {
                if (isset($variant['is_available'])) {
                    $variants[$index]['is_available'] = filter_var($variant['is_available'], FILTER_VALIDATE_BOOLEAN);
                }
            }
            $request->merge(['variants' => $variants]);
        }

        try {
            $validated = $request->validate([
                'category_id' => 'required|exists:categories,id',
                'name' => 'required|string|max:255',
                'slug' => 'nullable|string|max:255|unique:products,slug',
                'description' => 'nullable|string',
                'base_price' => 'required|numeric|min:0',
                'variants' => 'nullable|array',
                'variants.*.name' => 'required_with:variants|string|max:50',
                'variants.*.price_adjustment' => 'required_with:variants|numeric',
                'variants.*.is_available' => 'boolean',
                'variants.*.sort_order' => 'integer',
                'is_available' => 'boolean',
                'is_bestseller' => 'boolean',
                'images' => 'nullable|array',
                'images.*' => 'image|mimes:jpg,jpeg,png,gif,webp|max:4096',
                'image_alt_text' => 'nullable|array',
                'image_alt_text.*' => 'nullable|string|max:255',
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            \Illuminate\Support\Facades\Log::error('Validation failed for product store', [
                'errors' => $e->errors(),
                'input' => $request->all()
            ]);
            throw $e;
        }

        return \Illuminate\Support\Facades\DB::transaction(function () use ($validated, $request) {
            // 1. Generate slug jika kosong
            if (empty($validated['slug'])) {
                $validated['slug'] = Str::slug($validated['name']);
            }

            // 2. Buat produk
            // Exclude non-product table fields from mass create
            $productData = collect($validated)->only([
                'category_id', 'name', 'slug', 'description', 'base_price', 'is_available', 'is_bestseller'
            ])->toArray();

            $product = Product::create($productData);

            // 3. Simpan gambar jika ada
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $index => $image) {
                    $path = $image->store('products', 'public');
                    $alt = $request->input("image_alt_text.{$index}", $product->name);
                    ProductImage::create([
                        'product_id' => $product->id,
                        'image_url' => '/storage/' . $path,
                        'alt_text' => $alt,
                        'is_primary' => $index == 0,
                        'sort_order' => $index,
                    ]);
                }
            }

            // 4. Simpan variants jika ada
            foreach ($request->input('variants', []) as $variantData) {
                $product->variants()->create([
                    'name' => $variantData['name'],
                    'price_adjustment' => (float) $variantData['price_adjustment'],
                    'is_available' => filter_var($variantData['is_available'] ?? true, FILTER_VALIDATE_BOOLEAN),
                    'sort_order' => (int) ($variantData['sort_order'] ?? 0),
                ]);
            }

            return redirect()->route('products.index')->with('success', 'Product created successfully.');
        });
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/form', [
            'product' => $product->load('images'),
            'categories' => Category::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        \Illuminate\Support\Facades\Log::info('Updating product ID: ' . $product->id, [
            'request_all' => $request->all(),
            'has_files' => $request->hasFile('images'),
        ]);

        $request->merge([
            'is_available' => $request->boolean('is_available'),
            'is_bestseller' => $request->boolean('is_bestseller'),
        ]);

        // Fix variants nested booleans if they come as strings
        if ($request->has('variants')) {
            $variants = $request->input('variants');
            foreach ($variants as $index => $variant) {
                if (isset($variant['is_available'])) {
                    $variants[$index]['is_available'] = filter_var($variant['is_available'], FILTER_VALIDATE_BOOLEAN);
                }
            }
            $request->merge(['variants' => $variants]);
        }

        try {
            $validated = $request->validate([
                'category_id' => 'required|exists:categories,id',
                'name' => 'required|string|max:255',
                'slug' => 'nullable|string|max:255|unique:products,slug,' . $product->id,
                'description' => 'nullable|string',
                'variants' => 'nullable|array',
                'variants.*.id' => 'nullable|exists:product_variants,id',
                'variants.*.name' => 'required_with:variants|string|max:50',
                'variants.*.price_adjustment' => 'required_with:variants|numeric',
                'variants.*.is_available' => 'boolean',
                'variants.*.sort_order' => 'integer',
                'variants.*._destroy' => 'nullable|boolean',
                'base_price' => 'required|numeric|min:0',
                'is_available' => 'boolean',
                'is_bestseller' => 'boolean',
                'images' => 'nullable|array',
                'images.*' => 'image|mimes:jpg,jpeg,png,gif,webp|max:4096',
                'image_alt_text' => 'nullable|array',
                'image_alt_text.*' => 'nullable|string|max:255',
                'deleted_image_ids' => 'nullable|array',
                'deleted_image_ids.*' => 'exists:product_images,id'
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            \Illuminate\Support\Facades\Log::error('Validation failed for product update', [
                'errors' => $e->errors(),
                'input' => $request->all()
            ]);
            throw $e;
        }

        return \Illuminate\Support\Facades\DB::transaction(function () use ($validated, $product, $request) {
            if (empty($validated['slug'])) {
                $validated['slug'] = Str::slug($validated['name']);
            }

            // Exclude non-product table fields from mass update
            $productData = collect($validated)->only([
                'category_id', 'name', 'slug', 'description', 'base_price', 'is_available', 'is_bestseller'
            ])->toArray();
            
            $product->update($productData);

            // Handle image deletions
            if (!empty($validated['deleted_image_ids'])) {
                $imagesToDelete = ProductImage::whereIn('id', $validated['deleted_image_ids'])
                    ->where('product_id', $product->id)
                    ->get();

                foreach ($imagesToDelete as $image) {
                    // Extract relative path accurately
                    $filePath = str_replace('/storage/', '', $image->image_url);
                    Storage::disk('public')->delete($filePath);
                    $image->delete();
                }
            }

            // Handle new image uploads
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $index => $image) {
                    $path = $image->store('products', 'public');
                    $alt = $request->input("image_alt_text.{$index}", $product->name);
                    ProductImage::create([
                        'product_id' => $product->id,
                        'image_url' => '/storage/' . $path,
                        'alt_text' => $alt,
                        'is_primary' => $product->images()->count() === 0 && $index === 0,
                        'sort_order' => $product->images()->count() + $index
                    ]);
                }
            }

            // Handle variants
            $variantsInput = $request->input('variants', []);
            foreach ($variantsInput as $variantData) {
                if (!empty($variantData['_destroy']) && !empty($variantData['id'])) {
                    $product->variants()->where('id', $variantData['id'])->delete();
                } elseif (!empty($variantData['id'])) {
                    $product->variants()->where('id', $variantData['id'])->update([
                        'name' => $variantData['name'],
                        'price_adjustment' => (float) $variantData['price_adjustment'],
                        'is_available' => filter_var($variantData['is_available'] ?? true, FILTER_VALIDATE_BOOLEAN),
                        'sort_order' => (int) ($variantData['sort_order'] ?? 0),
                    ]);
                } else {
                    // Cleaner way to create only if not marked for destruction
                    if (empty($variantData['_destroy'])) {
                        $product->variants()->create([
                            'name' => $variantData['name'],
                            'price_adjustment' => (float) $variantData['price_adjustment'],
                            'is_available' => filter_var($variantData['is_available'] ?? true, FILTER_VALIDATE_BOOLEAN),
                            'sort_order' => (int) ($variantData['sort_order'] ?? 0),
                        ]);
                    }
                }
            }

            return redirect()->route('products.index')->with('success', 'Product updated successfully.');
        });
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()->route('products.index')->with('success', 'Product deleted successfully.');
    }
}
