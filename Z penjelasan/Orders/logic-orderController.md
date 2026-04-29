# 🛠️ Order Controller (Admin Logic)

> [!TIP]
> **Deskripsi:**
> Controller ini menangani operasional pesanan (orders) di sisi admin. Fokus utamanya adalah melihat daftar pesanan, melihat detail item (eager loading), dan memperbarui status pesanan.

---

### 📋 Method: index

`Line 17-22`

```php
public function index(): Response
{
    return Inertia::render('admin/orders/index', [
        'orders' => Order::with(['user', 'discount', 'orderSeats.seat'])->latest()->get(),
    ]);
}
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Fungsi `index()` ini bertugas menampilkan halaman utama pesanan.
> - Mengambil semua data order dengan **eager loading** relasi `user`, `discount`, dan `orderSeats.seat`.
> - Penggunaan `with()` sangat penting agar sistem tidak melakukan query berulang kali (N+1 problem) saat menampilkan data di tabel.
> - Data diurutkan dari yang terbaru (`latest()`).

---

### 🔍 Method: show (Detail Order)

`Line 27-32`

```php
public function show(Order $order): Response
{
    return Inertia::render('admin/orders/show', [
        'order' => $order->load(['user', 'items.product', 'items.variants', 'items.toppings', 'orderSeats.seat', 'discount']),
    ]);
}
```

> [!IMPORTANT]
> **Deskripsi Lengkap:**
>
> - Fungsi `show()` menampilkan detail lengkap satu pesanan tertentu.
> - Menggunakan `load()` untuk memuat relasi mendalam: User, Produk yang dibeli, Varian dan Topping pilihan pelanggan, Kursi yang dipesan, dan Voucher diskon yang digunakan.

---

### 🚥 Method: update (Status)

`Line 37-47`

```php
public function update(Request $request, Order $order): RedirectResponse
{
    $validated = $request->validate([
        'status' => 'required|string|in:pending,processing,completed,cancelled',
        'notes' => 'nullable|string',
    ]);

    $order->update($validated);
    return redirect()->route('admin.orders.index')->with('success', 'Order status updated successfully.');
}
```

> [!TIP]
> **Deskripsi Lengkap:**
>
> - Menangani pembaruan status pesanan.
> - **Validasi**: Menjamin status yang dimasukkan hanya salah satu dari: `pending`, `processing`, `completed`, atau `cancelled`.
> - Setelah berhasil diperbarui, pengguna diarahkan kembali ke daftar pesanan dengan notifikasi sukses.
