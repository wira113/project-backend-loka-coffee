# 🛠️ Categories Controller (Admin Logic)

> [!TIP]
> **Deskripsi:**
> File ini mengatur seluruh logika pengelolaan kategori di admin panel, mulai dari menampilkan daftar kategori, form tambah/edit, hingga penyimpanan data ke database.

---

### 🖥️ Method: index

`Line 18-23`

```php
public function index(): Response
{
    return Inertia::render('admin/categories/index', [
        'categories' => Category::orderBy('sort_order')->get(),
    ]);
}
```

> [!NOTE]
> **Deskripsi Lengkap (Cara Kerjanya):**
> Fungsi `index()` ini bertugas menampilkan halaman daftar kategori.
>
> - Mengambil semua data kategori dari database menggunakan `Category::orderBy('sort_order')->get()`.
> - Urutan data diurutkan berdasarkan kolom `sort_order` (nomor urutan).
> - Mengembalikan halaman Inertia `admin/categories/index` dan mengirimkan data kategori ke halaman tersebut via Inertia.

---

### 📝 Method: create

`Line 28-33`

```php
public function create(): Response
{
    return Inertia::render('admin/categories/form', [
        'category' => null,
    ]);
}
```

> [!NOTE]
> **Deskripsi Lengkap (Cara Kerjanya):**
> Fungsi `create()` ini bertugas menampilkan halaman form untuk membuat kategori baru.
>
> - Mengembalikan halaman Inertia `admin/categories/form` dan mengirimkan data category **null** ke halaman tersebut via Inertia agar form tampil kosong.

---

### 💾 Method: store (Simpan Kategori)

`Line 45-69`

```php
public function store(Request $request): RedirectResponse
{
    $validated = $request->validate([
        'name'      => 'required|string|max:255',
        'slug'      => 'nullable|string|max:255|unique:categories,slug',
        'sort_order'=> 'nullable|integer',
        'icon_url'  => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
    ]);
    // ... logic processing
}
```

> [!IMPORTANT]
> **Deskripsi Lengkap (Cara Kerjanya):**
> Fungsi `store()` ini bertugas menyimpan data kategori baru ke database.
>
> **1. VALIDASI INPUT:** Menggunakan `validate()` dengan aturan:
>
> - **name**: wajib diisi, string, maksimal 255 karakter.
> - **slug**: opsional, string, maksimal 255 karakter, harus unik di tabel categories.
> - **sort_order**: opsional, integer.
> - **icon_url**: opsional, file gambar, format jpg/jpeg/png/gif, ukuran maksimal 2MB.
>
> **2. AUTO-GENERATE SLUG:** Jika kolom slug tidak diisi, maka slug akan dibuat otomatis dari nama kategori menggunakan `Str::slug()`.
>
> **3. UPLOAD ICON:** Jika ada file `icon_url` yang dikirim, file tersebut akan disimpan ke folder `storage/app/public/categories` dan path-nya akan disimpan ke database.
>
> **4. MEMBUAT KATEGORI:** Data yang sudah divalidasi dan diproses akan disimpan ke database menggunakan `Category::create()`.
>
> **5. REDIRECT:** Setelah kategori berhasil dibuat, admin akan diarahkan kembali ke daftar kategori dengan pesan sukses ("Category created successfully").
