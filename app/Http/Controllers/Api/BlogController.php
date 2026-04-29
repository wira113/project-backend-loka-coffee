<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Http\Resources\BlogResource;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BlogController extends Controller
{
    /**
     * Display a listing of published blog posts.
     */
    public function index(Request $request): JsonResponse
    {
        $search = $request->input('search');
        $filters = $request->input('filter', []);
        $sort = $request->input('sort', '-published_at');

        $posts = BlogPost::with(['author', 'tags'])
            ->where('is_published', true)
            ->search($search)
            ->filter($filters)
            ->sort($sort)
            ->paginate($request->input('per_page', 10))
            ->withQueryString();

        return response()->json([
            'status' => 'success',
            'data' => BlogResource::collection($posts)->response()->getData(true)
        ]);
    }

    /**
     * Display the specified published blog post.
     */
    public function show($slug): JsonResponse
    {
        $post = BlogPost::with(['author', 'tags'])
            ->where('slug', $slug)
            ->where('is_published', true)
            ->first();

        if (!$post) {
            return response()->json([
                'status' => 'error',
                'message' => 'Blog post not found'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => new BlogResource($post)
        ]);
    }
}
