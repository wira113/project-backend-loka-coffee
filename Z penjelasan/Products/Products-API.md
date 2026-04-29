# 🌐 Product Catalog Controller (API)

> [!TIP]
> **Deskripsi:**
> File ini adalah API Controller yang bertugas melayani request dari frontend (Next.js/React/mobile) untuk menampilkan data produk. Berbeda dengan Admin Controller yang menggunakan Inertia dan merender halaman langsung, controller ini hanya mengembalikan data dalam format JSON. File ini digunakan di dua tempat:
>
> - Halaman katalog produk (menampilkan daftar produk dengan filter, search, dan pagination)
> - Halaman detail produk (menampilkan informasi lengkap satu produk berdasarkan slug)

---

### 📦 Namespace & Resources

`Line 1-11`

```php
namespace App\Http\Controllers\Api;
use App\Models\Category;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\JsonResponse;
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Controller ini berada di namespace Api — berbeda dengan Admin controller, controller ini khusus melayani request dari frontend (React/mobile) dan mengembalikan response JSON.
> - **ProductResource**: API Resource Laravel yang memformat data produk sebelum dikirim ke frontend. Berfungsi sebagai "filter" — menentukan field mana yang boleh dikirim dan bagaimana strukturnya, sehingga tidak semua kolom database terekspos ke publik.
> - **JsonResponse**: tipe return yang digunakan agar TypeScript/IDE tahu method ini selalu mengembalikan JSON, bukan redirect atau view.

---

### 🔍 Method: index (Katalog Produk)

`Line 16-52`

```php
public function index(Request $request): JsonResponse
{
    $search = $request->input('search');
    $filters = $request->input('filter', []);
    $sort = $request->input('sort', '-created_at');

    $productsQuery = Product::with(['category', 'images'])
        ->search($search)
        ->filter($filters)
        ->sort($sort)
        ->paginate($request->input('per_page', 12))
        ->withQueryString();

    $productResource = ProductResource::collection($productsQuery)->response()->getData(true);
    // ... logic return
}
```

> [!TIP]
> **Deskripsi Lengkap (Cara Kerja Index):**
> Mengembalikan daftar produk dengan dukungan search, filter, sort, dan pagination dalam satu endpoint.
>
> **1. AMBIL PARAMETER:**
>
> - **search**: kata kunci pencarian, contoh: `?search=kopi`
> - **filter**: array filter dengan format `?filter[category_id]=1&filter[is_available]=1`. Default [] jika tidak dikirim.
> - **sort**: field untuk sorting, default '-created_at' (tanda minus berarti DESC/terbaru dulu).
>
> **2. BUILD QUERY:**
>
> - `search()`, `filter()`, `sort()` adalah custom Scope yang didefinisikan di model Product. Scope memisahkan logic query dari controller agar kode lebih rapi.
> - `paginate(12)`: mengambil 12 produk per halaman secara default.
> - `withQueryString()`: memastikan semua parameter ikut terbawa di link pagination (tanpa ini, link "next page" akan kehilangan filter yang aktif).
>
> **3. FORMAT RESPONSE:**
>
> - `ProductResource::collection()`: memformat seluruh collection produk menggunakan Resource.
> - `->response()->getData(true)`: mengkonversi ke array PHP biasa (true = dengan asosiasi). Hasilnya sudah include meta (total, per_page, dll) dan links (prev, next).

---

### 📄 Method: show (Detail Produk)

`Line 54-70`

```php
public function show(string $slug): JsonResponse
{
    $product = Product::with(['category', 'images'])->where('slug', $slug)->first();

    if (!$product) {
        return response()->json([
            'status' => 'error',
            'message' => 'Product not found.'
        ], 404);
    }

    return response()->json([
        'status' => 'success',
        'data' => new ProductResource($product),
    ]);
}
```

> [!IMPORTANT]
> **Deskripsi Lengkap (Cara Kerja Show):**
> Mengembalikan detail satu produk berdasarkan slug (bukan ID). Menggunakan slug karena lebih SEO-friendly dan URL lebih readable di frontend: `/products/kopi-susu` vs `/products/5`.
>
> **1. AMBIL PRODUK:**
>
> - `where('slug', $slug)->first()` mencari produk berdasarkan slug. Menggunakan first() bukan findOrFail() agar bisa mengontrol response error sendiri dengan format JSON yang konsisten.
> - `with(['category', 'images'])`: eager load relasi yang dibutuhkan untuk halaman detail produk.
>
> **2. HANDLE NOT FOUND:**
>
> - Jika produk tidak ditemukan, langsung return JSON error dengan HTTP status 404. Format response error dibuat konsisten dengan response sukses (selalu ada field 'status').
>
> **3. RETURN RESPONSE:**
>
> - `new ProductResource($product)` memformat satu produk. Data produk dibungkus dalam key 'data' mengikuti konvensi JSON:API.
