<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\BlogTag;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BlogPostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('admin/blog-posts/index', [
            'posts' => BlogPost::with(['author', 'tags'])->latest()->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/blog-posts/form', [
            'post' => null,
            'tags' => BlogTag::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:blog_posts,slug',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'thumbnail_url' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:5120',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'tags' => 'nullable|array',
            'tags.*' => 'exists:blog_tags,id',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
        }

        $validated['author_id'] = $request->user()->id;

        if ($request->hasFile('thumbnail_url')) {
            $path = $request->file('thumbnail_url')->store('blog', 'public');
            $validated['thumbnail_url'] = '/storage/' . $path;
        }

        $post = BlogPost::create($validated);

        if (!empty($validated['tags'])) {
            $post->tags()->sync($validated['tags']);
        }

        return redirect()->route('blog-posts.index')->with('success', 'Blog post created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BlogPost $blogPost): Response
    {
        return Inertia::render('admin/blog-posts/form', [
            'post' => $blogPost->load('tags'),
            'tags' => BlogTag::all(),
        ]);
    }

    public function show(BlogPost $blogPost): Response
    {
        return Inertia::render('admin/blog-posts/show', [
            'post' => $blogPost->load('author', 'tags'),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, BlogPost $blogPost): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:blog_posts,slug,' . $blogPost->id,
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'thumbnail_url' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:5120',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'tags' => 'nullable|array',
            'tags.*' => 'exists:blog_tags,id',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
        }

        if ($request->hasFile('thumbnail_url')) {
            // Delete old thumbnail
            if ($blogPost->thumbnail_url) {
                $oldPath = str_replace('/storage/', '', $blogPost->thumbnail_url);
                \Illuminate\Support\Facades\Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('thumbnail_url')->store('blog', 'public');
            $validated['thumbnail_url'] = '/storage/' . $path;
        } else {
            // Jika tidak ada file baru diupload, jangan hapus thumbnail lama
            unset($validated['thumbnail_url']);
        }

        $blogPost->update($validated);

        if (isset($validated['tags'])) {
            $blogPost->tags()->sync($validated['tags']);
        }

        return redirect()->route('blog-posts.index')->with('success', 'Blog post updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BlogPost $blogPost): RedirectResponse
    {
        $blogPost->delete();

        return redirect()->route('blog-posts.index')->with('success', 'Blog post deleted successfully.');
    }
}
