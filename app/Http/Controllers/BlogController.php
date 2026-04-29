<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    /**
     * Display the blog listing page.
     */
    public function index(): Response
    {
        return Inertia::render('blog-list');
    }

    /**
     * Display a specific blog post detail page.
     */
    public function show(string $slug): Response
    {
        return Inertia::render('blog-detail', [
            'slug' => $slug,
        ]);
    }
}
