<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display the product catalog page.
     */
    public function index(): Response
    {
        return Inertia::render('products');
    }

    /**
     * Display a specific product detail page.
     */
    public function show(string $slug): Response
    {
        return Inertia::render('product-detail', [
            'slug' => $slug,
        ]);
    }
}
