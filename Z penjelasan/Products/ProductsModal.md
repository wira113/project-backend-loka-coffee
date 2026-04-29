# 📦 Product Modal (Add & Edit)

> [!TIP]
> **Deskripsi:**
> Tampilan ini digunakan untuk menambah dan mengedit produk di admin panel, tanpa berpindah halaman.

---

### 📦 Imports & Interfaces

`Line 1-26`

```tsx
import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
...
interface VariantForm { ... }
interface Props { ... }
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - **router**: digunakan untuk mengirim request ke server Laravel tanpa full page reload (via Inertia.js).
> - **useEffect**: untuk sync state data setiap kali modal dibuka atau product berubah.
> - **useState**: untuk menyimpan state lokal seperti data form, variants, errors, dan processing.
> - **X, Plus, Trash2**: ikon dari lucide-react untuk tombol hapus gambar, tambah varian, dan hapus varian.
> - **VariantForm**: interface lokal yang mendefinisikan struktur data tiap varian di form (berbeda dengan ProductVariant dari types karena ada field tambahan \_destroy).
> - **Props**: mendefinisikan data yang dibutuhkan komponen ini dari parent — open (apakah modal terbuka), onOpenChange (callback untuk buka/tutup), product (data produk saat edit, null saat create), dan categories (list kategori untuk dropdown).

---

### ⚙️ State Management

`Line 43-60`

```tsx
const [processing, setProcessing] = useState(false);
const [errors, setErrors] = useState<Record<string, string>>({});
const [data, setData] = useState({ ... });
const [variants, setVariants] = useState<VariantForm[]>([]);
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - **processing**: mengontrol status loading saat form sedang disubmit. Tombol submit di-disable saat true untuk mencegah double submit.
> - **errors**: menyimpan pesan error validasi dari Laravel, dikelompokkan per field (contoh: { name: "Nama wajib diisi", base_price: "Harga harus angka" }).
> - **data**: menyimpan semua nilai input form utama produk. Diinisialisasi kosong karena akan diisi ulang oleh useEffect setiap kali modal dibuka.
> - **variants**: menyimpan array varian produk. Dikelola terpisah dari data karena butuh logika khusus (tambah, update, hapus, mark \_destroy).

---

### 🔄 Sync Logic (useEffect)

`Line 62-82`

```tsx
useEffect(() => {
    if (open) {
        setData({ ... });
        setVariants( product?.variants?.map(...) || [] );
        setErrors({});
    }
}, [open, product]);
```

> [!TIP]
> **Deskripsi Lengkap:**
>
> - useEffect ini adalah fix utama untuk bug "data kosong saat edit".
> - Masalahnya: useState hanya dijalankan sekali saat komponen pertama di-mount, jadi ketika product prop berubah (saat klik edit produk berbeda), state tidak ikut update.
> - Solusinya: useEffect dengan dependency [open, product] — setiap kali modal dibuka atau product yang dipilih berubah, state di-reset ulang sesuai data terbaru.
> - setErrors({}) dipanggil sekaligus untuk membersihkan error dari sesi sebelumnya.
> - Variants di-map dari product.variants (data dari server) ke format VariantForm (format yang dibutuhkan form). Jika tidak ada variants, default ke array kosong [].

---

### 🛠️ Variant Handlers

`Line 84-115`

```tsx
const addVariant = () => { ... };
const updateVariant = (index, field, value) => { ... };
const removeVariant = (index) => { ... };
```

> [!TIP]
> **Deskripsi Lengkap:**
>
> - **addVariant**: menambahkan satu objek variant baru ke array variants dengan nilai default kosong. sort_order otomatis diisi dengan panjang array saat ini.
> - **updateVariant**: mengupdate satu field spesifik pada variant di index tertentu menggunakan spread operator agar immutable (tidak langsung mutasi state).
> - **removeVariant**: ada dua perilaku berbeda —
>     - Variant BARU (tidak punya id): langsung dihapus dari array dengan splice.
>     - Variant EXISTING (punya id dari database): tidak dihapus dari array, tapi ditandai \_destroy: true. Ini penting agar Laravel tahu variant mana yang perlu di-delete di database.

---

### 📤 Form submission

`Line 117-136`

```tsx
const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.post(url, { ...data, variants }, { forceFormData: true, ... });
};
```

> [!IMPORTANT]
> **Deskripsi Lengkap:**
>
> - e.preventDefault() mencegah browser melakukan submit form HTML biasa (yang akan reload halaman).
> - URL ditentukan secara dinamis: jika ada product (mode edit) → pakai URL update dengan ID produk; jika tidak (mode create) → pakai URL store.
> - forceFormData: true diperlukan karena payload mengandung File (gambar). Inertia.js perlu tahu untuk encode sebagai multipart/form-data bukan JSON.
> - variants dikirim bersama data utama. Laravel akan menerima ini sebagai array dan memproses setiap varian (create/update/delete) berdasarkan field id dan \_destroy.
> - onSuccess: tutup modal dan reset tidak diperlukan karena useEffect akan menangani reset saat modal dibuka kembali.
> - onError: simpan errors dari Laravel ke state untuk ditampilkan di bawah masing-masing field.

---

### 🖼️ Image Management

`Line 221-280`

```tsx
<Input type="file" multiple ... />
{product?.images && ...}   /* Gambar existing */
{data.images.length > 0 && ...} /* Preview gambar baru */
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Input file menggunakan Array.from(files) untuk mengkonversi FileList (object browser) ke array JavaScript biasa yang bisa disimpan di state.
> - Gambar existing (dari server) ditampilkan hanya saat mode edit (product ada). Setiap gambar bisa ditandai untuk dihapus dengan menyimpan id-nya ke deleted_image_ids.
> - Logika toggle hapus: jika id sudah ada di deleted_image_ids → keluarkan (batalkan hapus); jika belum ada → masukkan (tandai hapus). Visual feedback berupa opacity dan label "Dihapus".
> - Preview gambar baru menggunakan URL.createObjectURL(file) untuk menampilkan gambar langsung dari File object tanpa perlu upload ke server dulu.

---

### ✅ Form Footer

`Line 361-375`

```tsx
<Button variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
<Button type="submit" disabled={processing}>
    {product ? 'Perbarui' : 'Buat'}
</Button>
```

> [!TIP]
> **Deskripsi Lengkap:**
>
> - Tombol Batal memanggil onOpenChange(false) untuk menutup modal tanpa submit.
> - Tombol submit menampilkan teks berbeda tergantung mode: "Buat" saat create, "Perbarui" saat edit.
> - disabled={processing} mencegah double-submit saat request sedang berjalan.
> - type="submit" pada tombol akan men-trigger onSubmit pada elemen <form> di atasnya, yang kemudian memanggil handleSubmit.
