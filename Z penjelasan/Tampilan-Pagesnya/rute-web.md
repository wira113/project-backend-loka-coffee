# 🌐 Web Routes

> [!TIP]
> **Deskripsi:**
> File ini adalah file routing utama aplikasi yang mendefinisikan semua URL yang bisa diakses.
> Terbagi menjadi dua kelompok besar:
>
> - **Admin Routes**: semua halaman admin yang membutuhkan autentikasi dan role admin.
> - **Webhook Route**: endpoint khusus untuk menerima notifikasi pembayaran dari Xendit.
>
> File ini tidak mengandung logic apapun — hanya mendaftarkan URL dan mengarahkannya
> ke Controller yang sesuai.

---

### 🔀 Redirect Root

`Line 8`

```php
Route::redirect('/', '/login')->name('home');
```

> [!NOTE]
> **Deskripsi:**
>
> - Mengalihkan URL root `/` ke halaman `/login` secara otomatis.
> - Artinya jika user mengetik domain saja (misal `localhost:8000`), langsung diarahkan ke halaman login.
> - `.name('home')` memberi nama route ini `home` agar bisa dipanggil via `route('home')` dari manapun.

---

### 🔐 Admin Route Group

`Line 19-32`

```php
Route::prefix('admin')
    ->middleware(['auth', 'admin'])
    ->group(function () {
        Route::get('dashboard', ...)->name('dashboard');
        Route::resource('categories', CategoryController::class)->except(['show']);
        Route::resource('products', ProductController::class)->except(['show']);
        ...
    });
```

> [!IMPORTANT]
> **Deskripsi:**
>
> - `prefix('admin')`: semua route di dalam group ini otomatis diawali `/admin/` — contoh: `/admin/dashboard`, `/admin/products`.
> - `middleware(['auth', 'admin'])`: dua middleware diterapkan ke semua route dalam group:
>     - `auth`: memastikan user sudah login. Jika belum, otomatis redirect ke halaman login.
>     - `admin`: memastikan user yang login memiliki role admin. Mencegah customer biasa mengakses halaman admin.
> - `group()`: membungkus semua route admin dalam satu grup agar prefix dan middleware tidak perlu ditulis ulang di setiap route.

---

### 📋 Admin Routes Detail

`Line 21-31`

```php
Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
Route::resource('categories', CategoryController::class)->except(['show']);
Route::resource('products', ProductController::class)->except(['show']);
Route::resource('bookings', BookingController::class);
Route::resource('seats', SeatController::class)->except(['show']);
Route::resource('booking-packages', BookingPackageController::class)->except(['show']);
Route::resource('orders', OrderController::class)->only(['index', 'show', 'update', 'destroy']);
Route::resource('discounts', DiscountController::class)->except(['show']);
Route::resource('blog-posts', BlogPostController::class);
Route::resource('product-reviews', ProductReviewController::class)->only(['index', 'destroy']);
```

> [!NOTE]
> **Deskripsi:**
>
> - `Route::resource()` otomatis mendaftarkan 7 route sekaligus (index, create, store, show, edit, update, destroy) mengikuti konvensi REST.
> - `->except(['show'])`: menghapus route show dari resource karena halaman detail tidak dibutuhkan — data ditampilkan via modal di halaman index.
> - `->only([...])`: kebalikan dari except — hanya mendaftarkan route yang disebutkan saja.
>
> Penjelasan per resource:
>
> | Resource           | Keterangan                                                                                            |
> | ------------------ | ----------------------------------------------------------------------------------------------------- |
> | `dashboard`        | Hanya satu route GET, bukan resource penuh                                                            |
> | `categories`       | Tanpa show — CRUD lewat modal di index                                                                |
> | `products`         | Tanpa show — CRUD lewat modal di index                                                                |
> | `bookings`         | Full resource — ada halaman detail booking                                                            |
> | `seats`            | Tanpa show — CRUD lewat modal di index                                                                |
> | `booking-packages` | Tanpa show — CRUD lewat modal di index                                                                |
> | `orders`           | Hanya index, show, update, destroy — tidak ada create/edit karena order dibuat dari frontend customer |
> | `discounts`        | Tanpa show — CRUD lewat modal di index                                                                |
> | `blog-posts`       | Full resource — ada halaman detail/preview post                                                       |
> | `product-reviews`  | Hanya index dan destroy — admin hanya bisa lihat dan hapus review                                     |

---

### 💳 Xendit Webhook Route

`Line 35`

```php
Route::post('/xendit/webhook', [PaymentWebhookController::class, 'handleXenditWebhook'])
    ->name('xendit.webhook');
```

> [!IMPORTANT]
> **Deskripsi:**
>
> - Route ini berada **di luar** group admin — tidak memerlukan autentikasi karena yang mengaksesnya adalah server Xendit, bukan user.
> - `POST /xendit/webhook`: Xendit akan mengirim request POST ke URL ini setiap kali ada perubahan status pembayaran (berhasil, gagal, expired).
> - `handleXenditWebhook`: method di `PaymentWebhookController` yang memproses notifikasi dari Xendit — biasanya mengupdate `payment_status` order di database.
> - Route ini harus didaftarkan di Xendit Dashboard sebagai Webhook URL agar Xendit tahu kemana harus mengirim notifikasi.
> - **Penting**: route ini sebaiknya diproteksi dengan verifikasi token dari Xendit di dalam controller untuk memastikan request benar-benar datang dari Xendit, bukan dari pihak lain.

---

### ⚙️ Settings Routes

`Line 37`

```php
require __DIR__.'/settings.php';
```

> [!NOTE]
> **Deskripsi:**
>
> - Memuat file `routes/settings.php` ke dalam file routing utama.
> - Biasanya berisi route untuk pengaturan akun user seperti update profil, ganti password, dan preferensi lainnya.
> - Dipisahkan ke file tersendiri agar `web.php` tidak terlalu panjang dan setiap kelompok route mudah ditemukan.
