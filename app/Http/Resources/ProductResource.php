<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'base_price' => (float) $this->base_price,
            'category' => [
                'id' => $this->category?->id,
                'name' => $this->category?->name,
                'slug' => $this->category?->slug,
            ],
            'primary_image' => ($img = $this->images->where('is_primary', true)->first() ?? $this->images->first()) 
                ? (str_starts_with($img->image_url, 'http') ? $img->image_url : url(Storage::url(ltrim(str_replace('storage/', '', $img->image_url), '/'))))
                : url('images/placeholder.jpg'),
            'all_images' => $this->images->map(fn($img) => [
                'url' => str_starts_with($img->image_url, 'http') ? $img->image_url : url(Storage::url(ltrim(str_replace('storage/', '', $img->image_url), '/'))),
                'alt' => $img->alt_text,
                'primary' => $img->is_primary
            ]),
            'availability' => [
                'is_available' => (bool) $this->is_available,
                'status_text' => $this->is_available ? 'In Stock' : 'Out of Stock',
            ],
            'is_bestseller' => (bool) $this->is_bestseller,
            'average_rating' => (float) ($this->reviews->avg('rating') ?? 0),
            'total_reviews' => (int) $this->reviews->count(),
            'reviews' => $this->reviews->map(fn($r) => [
                'id' => $r->id,
                'user_name' => $r->user?->name,
                'rating' => (int) $r->rating,
                'comment' => $r->comment,
                'created_at' => $r->created_at?->diffForHumans(),
            ]),
            'variants' => $this->variants->map(fn($v) => [
                'id' => $v->id,
                'name' => $v->name,
                'price_adjustment' => (float) $v->price_adjustment,
                'is_available' => (bool) $v->is_available,
            ]),
            'toppings' => $this->toppings->map(fn($t) => [
                'id' => $t->id,
                'name' => $t->name,
                'base_price' => (float) $t->base_price,
                'is_available' => (bool) $t->is_available,
            ]),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
