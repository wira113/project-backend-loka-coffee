<?php

namespace Database\Factories;

use App\Models\BookingPackage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\BookingPackage>
 */
class BookingPackageFactory extends Factory
{
    protected $model = BookingPackage::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->words(3, true),
            'label' => $this->faker->randomElement(['Permula', 'Populer', 'Korporat', 'Unik']),
            'description' => $this->faker->sentence(),
            'duration_hour' => $this->faker->randomFloat(1, 1, 8),
            'min_person' => 2,
            'max_person' => 20,
            'max_capacity' => 50,
            'price_per_pax' => $this->faker->randomFloat(2, 50000, 500000),
            'is_popular' => $this->faker->boolean(),
            'is_active' => true,
        ];
    }
}
