---
name: laravel-model
description: "Pengelolaan Object-Relational Mapping (ORM), keamanan mass assignment, relasi antar tabel, dan transformasi data."
---

# Laravel Model Skills

## Key Concepts
* **Mass Assignment:** Mengatur properti `$fillable` untuk menentukan kolom yang boleh diisi secara massal atau `$guarded` untuk memproteksi kolom sensitif.
* **One-to-One Relationship:** Mendefinisikan hubungan tunggal menggunakan method `hasOne()` dan kebalikannya `belongsTo()`.
* **One-to-Many Relationship:** Mendefinisikan hubungan satu ke banyak menggunakan method `hasMany()` dan kebalikannya `belongsTo()`.
* **Many-to-Many Relationship:** Mengelola tabel pivot menggunakan method `belongsToMany()` beserta parameter table name dan foreign key.
* **Attribute Casting:** Transformasi otomatis tipe data database ke tipe data PHP seperti `array`, `json`, `object`, `boolean`, `integer`, dan `datetime`.

## Implementation Example
```php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    // Menentukan kolom yang dapat diisi melalui Product::create()
    protected $fillable = ['name', 'slug', 'description'];

    // Mengonversi string database menjadi objek Carbon/Datetime
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relasi One-to-Many ke model Product
    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }
}