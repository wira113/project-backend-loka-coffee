# 🛒 Order Controller (API)

> [!TIP]
> **Deskripsi:**
> File ini adalah API Controller yang bertugas menangani pembuatan order baru dari frontend
> (aplikasi customer). Berbeda dengan Admin Order Controller yang hanya mengelola order yang
> sudah ada, controller ini memproses seluruh alur pembuatan order dari awal hingga
> menghasilkan link pembayaran via Xendit.
>
> File ini hanya memiliki satu method: `store()` — karena order tidak bisa dibuat dari admin,
> tidak diedit oleh customer, dan penghapusan ditangani di Admin Controller.

---

### 🔧 Method: store (Buat Order Baru)

`Line 14-85`

```php
public function store(Request $request)
{
    // 1. Validasi
    // 2. Buat order dengan nilai awal
    // 3. Simpan kursi jika dine-in
    // 4. Hitung total & simpan items
    // 5. Update grand total
    // 6. Buat invoice Xendit
    // 7. Return response
}
```

> [!IMPORTANT]
> **Deskripsi (Alur Kerja store):**
> Method ini menangani seluruh proses pembuatan order dalam satu request — mulai dari
> validasi input, menyimpan order, memproses item, hingga menghasilkan link pembayaran.

---

### ✅ Bagian 1: Validasi

`Line 15-28`

```php
request()->validate([
    'customer_name' => 'required',
    'customer_email' => 'required',
    'customer_phone' => 'required',
    'order_type' => 'nullable|in:dine_in,takeaway,delivery',
    'seat_ids' => 'nullable|array',
    'seat_ids.*' => 'exists:seats,id',
    'items.*.id' => 'required',
    'items.*.quantity' => 'required',
    'items.*.price' => 'required',
    'total_price' => 'required',
    'items.*.notes' => 'nullable',
    'discount_amount' => 'nullable',
]);
```

> [!NOTE]
> **Deskripsi:**
>
> - `request()->validate()` digunakan langsung (bukan `$request->validate()`) — keduanya sama, hanya gaya penulisan berbeda.
> - `order_type` nullable dengan rule `in:` — hanya nilai tertentu yang diizinkan. Jika tidak dikirim, akan default ke `'delivery'` di langkah berikutnya.
> - `seat_ids.*` => `exists:seats,id` — memvalidasi setiap ID kursi satu per satu, memastikan kursi benar-benar ada di database dan tidak bisa dimanipulasi.
> - `items.*.id`, `items.*.quantity`, `items.*.price` — validasi per item dalam array menggunakan wildcard `*`. Semua item wajib punya ketiga field ini.
> - `discount_amount` nullable — diskon opsional, bisa tidak dikirim sama sekali.

---

### 📝 Bagian 2: Buat Order dengan Nilai Awal

`Line 29-46`

```php
$order = Order::create([
    'user_id' => $request->user()->id,
    'total_price' => "0",
    'subtotal' => $request->total_price,
    'grand_total' => "0",
    'order_type' => $request->order_type ?? 'delivery',
    'status' => 'pending',
    'discount_amount' => $request->discount_amount,
    ...
]);
```

> [!NOTE]
> **Deskripsi:**
>
> - Order dibuat terlebih dahulu dengan `total_price` dan `grand_total` bernilai `"0"` karena nilai sesungguhnya baru bisa dihitung setelah loop items selesai di langkah 4.
> - `$request->user()->id` mengambil ID user yang sedang login via token autentikasi (Sanctum). Memastikan order selalu terikat ke akun yang benar.
> - `subtotal` diisi dari `$request->total_price` yang dikirim frontend sebagai harga sebelum diskon.
> - `order_type ?? 'delivery'`: jika frontend tidak mengirim order_type, default ke delivery.
> - `status: 'pending'` dan `payment_status: 'unpaid'` diset otomatis — customer tidak bisa memilih status sendiri.

---

### 💺 Bagian 3: Simpan Kursi (Khusus Dine-In)

`Line 48-54`

```php
if ($request->has('seat_ids') && is_array($request->seat_ids)
    && in_array($request->order_type, ['dine_in', 'dine-in'])) {
    foreach ($request->seat_ids as $seatId) {
        $order->orderSeats()->create(['seat_id' => $seatId]);
    }
}
```

> [!NOTE]
> **Deskripsi:**
>
> - Kursi hanya disimpan jika **tiga kondisi** terpenuhi sekaligus:
>     1. `seat_ids` dikirim dalam request.
>     2. `seat_ids` berupa array (bukan nilai tunggal).
>     3. `order_type` adalah `dine_in` atau `dine-in` — dua format dicek karena frontend mungkin mengirim dengan format berbeda.
> - `$order->orderSeats()->create()` membuat record di tabel `order_seats` via relasi — `order_id` otomatis terisi tanpa perlu set manual.
> - Order dengan tipe `delivery` atau `takeaway` melewati bagian ini sepenuhnya.

---

### 🧮 Bagian 4: Hitung Total & Simpan Items

`Line 55-69`

```php
$totalammount = 0;
foreach ($request->items as $item) {
    $totalammount += $item['price'] * $item['quantity'];
    $product = Product::find($item['id']);
    $order->items()->create([
        'product_id' => $product->id,
        'product_name' => $product->name,
        'quantity' => $item['quantity'],
        'unit_price' => $item['price'],
        'subtotal' => $item['price'] * $item['quantity'],
        'notes' => $item['notes'],
    ]);
}
$order->total_price = $totalammount;
$order->grand_total = $totalammount - $request->discount_amount;
$order->save();
```

> [!IMPORTANT]
> **Deskripsi:**
>
> - `$totalammount` diakumulasi di setiap iterasi: harga × kuantitas per item dijumlahkan satu per satu.
> - `Product::find($item['id'])` mengambil data produk dari database untuk menyimpan `product_name` sebagai snapshot — penting agar nama produk di order tidak berubah meski produk diedit atau dihapus di kemudian hari.
> - `subtotal` per item dihitung langsung: `price × quantity` dan disimpan di tabel `order_items`.
> - Setelah loop selesai, `total_price` dan `grand_total` di-update:
>     - `total_price` = total semua item tanpa diskon.
>     - `grand_total` = total dikurangi discount_amount.
> - `$order->save()` dipanggil untuk menyimpan perubahan `total_price` dan `grand_total` ke database.

---

### 💳 Bagian 5: Buat Invoice Xendit

`Line 71-79`

```php
$xenditService = new XenditService();
$invoice = $xenditService->createInvoice($order);
$order->update([
    'payment_id' => $invoice['id'],
    'payment_url' => $invoice['invoice_url'],
]);
```

> [!IMPORTANT]
> **Deskripsi:**
>
> - `XenditService` adalah service class custom yang membungkus komunikasi dengan Xendit API — memisahkan logic pembayaran dari controller agar lebih rapi dan mudah diganti jika payment gateway berubah.
> - `createInvoice($order)` mengirim data order ke Xendit dan mendapatkan kembali `id` invoice dan `invoice_url` (link pembayaran).
> - `payment_id` dan `payment_url` disimpan ke order agar bisa digunakan untuk cek status pembayaran dan menampilkan link ke customer.
> - Xendit dipanggil **setelah** semua data order tersimpan — memastikan invoice dibuat dengan data yang sudah lengkap dan akurat.

---

### 📤 Bagian 6: Return Response

`Line 81-85`

```php
return response()->json([
    'message' => 'Order created successfully',
    'data' => $order,
    'payment_url' => $invoice['invoice_url'],
]);
```

> [!NOTE]
> **Deskripsi:**
>
> - Mengembalikan tiga data sekaligus dalam satu response:
>     - `message`: konfirmasi order berhasil dibuat.
>     - `data`: seluruh object order yang baru dibuat — frontend bisa langsung mengakses `order.id` untuk redirect ke halaman detail order.
>     - `payment_url`: link pembayaran Xendit yang langsung bisa dibuka oleh customer untuk menyelesaikan pembayaran.
> - HTTP status default 200 — tidak perlu set manual karena `response()->json()` tanpa parameter kedua otomatis 200.
