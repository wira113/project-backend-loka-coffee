<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('booking_packages', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('label', 50)->nullable();
            $table->text('description')->nullable();
            $table->decimal('duration_hour', 3, 1);
            $table->integer('min_person');
            $table->integer('max_person');
            $table->integer('max_capacity');
            $table->decimal('price_per_pax', 12, 2);
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('booking_packages');
    }
};
