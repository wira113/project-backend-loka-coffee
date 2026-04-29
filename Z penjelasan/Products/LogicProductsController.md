# 🛠️ Product Controller (Admin Logic)

> [!TIP]
> **Deskripsi:**
> File ini adalah Admin Controller yang bertugas mengelola seluruh operasi CRUD produk di halaman admin. Berbeda dengan API Controller yang mengembalikan JSON untuk frontend publik, controller ini menggunakan Inertia.js untuk merender halaman React langsung dari Laravel dan mengembalikan RedirectResponse setelah operasi berhasil.
>
> **File ini digunakan di:**
>
> - Halaman daftar produk admin (menampilkan tabel semua produk)
> - Form tambah produk baru
> - Form edit produk yang sudah ada
> - Proses hapus produk

---

### 📦 Namespace & Imports

`Line 1-14`

```php
namespace App\Http\Controllers\Admin;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Controller ini berada di namespace Admin untuk memisahkan logic admin dari API atau controller lain.
> - **Category**: digunakan untuk mengambil semua kategori sebagai pilihan dropdown di form produk.
> - **Product**: model utama yang digunakan untuk semua operasi CRUD produk.
> - **ProductImage**: model terpisah untuk mengelola gambar produk (relasi one-to-many dengan Product).
> - **Storage**: facade Laravel untuk operasi file system — digunakan saat menghapus file gambar dari disk.
> - **Inertia**: digunakan untuk merender halaman React sambil mengirim data dari Laravel sebagai props.
> - **Str**: helper Laravel untuk generate slug otomatis dari nama produk menggunakan `Str::slug()`.

---

### 🖥️ Method: index

`Line 19-25`

```php
public function index(): Response
{
    return Inertia::render('admin/products/index', [
        'products' => Product::with(['category', 'images', 'variants'])->latest()->get(),
        'categories' => Category::all(),
    ]);
}
```

> [!TIP]
> **Deskripsi Lengkap:**
>
> - Merender halaman index produk dan mengirim dua data sebagai props ke React.
> - **products**: semua produk diambil dengan eager loading relasi category, images, dan variants. Eager loading (`with()`) mencegah N+1 query problem — tanpa ini, setiap baris tabel akan membuat query terpisah ke database untuk mengambil data relasinya.
> - **latest()**: mengurutkan produk dari yang terbaru (berdasarkan created_at DESC).
> - **categories**: semua kategori dikirim untuk mengisi dropdown di ProductModal saat user ingin tambah atau edit produk.

---

### 📝 Method: create

`Line 27-33`

```php
public function create(): Response
{
    return Inertia::render('admin/products/form', [
        'product' => null,
        'categories' => Category::all(),
    ]);
}
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Merender halaman form produk dalam mode Create.
> - **product: null** dikirim secara eksplisit agar komponen Form di React tahu ini mode create, sehingga form ditampilkan kosong dan tombol submit bertulisan "Create".
> - Method ini hanya relevan jika ada halaman form terpisah. Jika produk dikelola lewat modal di halaman index, method ini tidak dipakai.

---

### 💾 Method: store (Simpan Produk Baru)

`Line 35-88`

```php
public function store(Request $request): RedirectResponse
{
    // ... validasi & logic simpan
}
```

> [!IMPORTANT]
> **Deskripsi Lengkap (Langkah Kerja Store):**
> Menangani request POST untuk membuat produk baru. Urutannya penting — redirect() harus dipanggil paling akhir.
>
> **1. VALIDASI:** `$request->validate()` memvalidasi semua input. Jika tidak valid, Laravel otomatis mengembalikan error. Aturan penting:
>
> - `exists:categories,id`: Memastikan category_id benar-benar ada.
> - `required_with:variants`: Field name wajib jika array variants dikirim.
> - `images.*`: Validasi per file gambar (max 4MB).
>
> **2. GENERATE SLUG:** Jika user tidak mengisi slug, otomatis di-generate dari nama produk menggunakan `Str::slug()`.
>
> **3. BUAT PRODUK:** `Product::create($validated)` menyimpan produk (hanya field di `$fillable`).
>
> **4. SIMPAN GAMBAR:** Setiap gambar disimpan ke folder `products` di disk public, lalu record `ProductImage` dibuat.
>
> **5. SIMPAN VARIANTS:** Setiap variant dibuat via relasi `$product->variants()->create()` agar product_id otomatis terisi.
>
> **6. REDIRECT:** Dipanggil paling akhir dengan pesan sukses.

---

### ✏️ Method: edit

`Line 90-96`

```php
public function edit(Product $product): Response
{
    return Inertia::render('admin/products/form', [
        'product' => $product->load('images'),
        'categories' => Category::all(),
    ]);
}
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Merender halaman form produk dalam mode Edit dengan data produk yang sudah ada.
> - **$product**: Laravel otomatis mengambil produk dari database menggunakan **Route Model Binding**.
> - **load('images')**: lazy eager loading untuk memuat relasi images setelah model diambil.

---

### 🗑️ Method: destroy

`Line 162-167`

```php
public function destroy(Product $product): RedirectResponse
{
    $product->delete();
    return redirect()->route('products.index')->with('success', 'Product deleted successfully.');
}
```

> [!CAUTION]
> **Perhatian Khusus (Penting):**
>
> - **Peringatan**: Perintah `$product->delete()` hanya menghapus baris di database.
> - Gambar fisik di storage **TIDAK** otomatis terhapus saat produk dihapus.
> - Untuk menghapus gambar juga, perlu ditambahkan logic hapus file atau gunakan model event `static::deleting` di file `Product.php`.
