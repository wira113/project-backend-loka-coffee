<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BlogPostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = \App\Models\User::where('role', 'admin')->first();

        // If no admin user exists, create one
        if (!$admin) {
            $admin = \App\Models\User::factory()->create([
                'name' => 'Admin Loka',
                'email' => 'admin@loka.com',
                'role' => 'admin',
                'password' => bcrypt('password'),
            ]);
        }

        // Create 10 blog posts associated with the admin
        \App\Models\BlogPost::factory()->count(10)->create([
            'author_id' => $admin->id,
        ]);
        
        // Also create some tags
        $tags = ['Coffee', 'Brewing', 'Latte Art', 'Promotion', 'Events'];
        foreach ($tags as $tagName) {
            \App\Models\BlogTag::firstOrCreate([
                'name' => $tagName,
                'slug' => \Illuminate\Support\Str::slug($tagName),
            ]);
        }

        // Randomly attach tags to posts
        $blogTags = \App\Models\BlogTag::all();
        \App\Models\BlogPost::all()->each(function ($post) use ($blogTags) {
            $post->tags()->attach(
                $blogTags->random(rand(1, 3))->pluck('id')->toArray()
            );
        });
    }
}
