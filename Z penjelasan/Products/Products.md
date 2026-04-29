# 📂 Products: Index, Form, & Columns

> [!TIP]
> **Ringkasan Proyek:**
> File ini adalah dokumentasi untuk manajemen produk di admin panel yang mencakup tampilan daftar, form input, dan definisi kolom tabel.

---

# 🟢 Products bagian Index

> [!TIP]
> **Deskripsi:**
> Tampilan ini menampilkan read dari data products. Berfungsi mengelola seluruh operasi CRUD produk di halaman admin menggunakan Inertia.js untuk merender halaman React langsung dari Laravel.

### 📍 Navigasi: Breadcrumbs

`Line 11-20`

```tsx
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Products', href: '/admin/products' },
];
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Ini adalah navigasi breadcrumb — penunjuk posisi user di dalam aplikasi, biasanya tampil di bagian atas halaman seperti ini: Dashboard > Products. Jadi sistem breadcrumb ini akan mempermudah user untuk navigasi di dalam aplikasi.

### 🔧 Props Definition

`Line 22-25`

```tsx
interface Props {
    products: Product[];
}
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Fungsinya ada dua:
>
> 1. **Validasi tipe data**: TypeScript akan error jika products tidak dikirim atau formatnya salah. Misalnya jika backend mengirim string bukan array, langsung ketahuan.
> 2. **Dokumentasi**: Developer langsung tahu data apa saja yang dibutuhkan halaman ini tanpa perlu baca keseluruhan kode.

---

### 📂 Modal Logic & Handlers

`Line 27-40`

```tsx
const [open, setOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setOpen(true);
};

const handleCreate = () => {
    setSelectedProduct(null);
    setOpen(true);
};
```

> [!TIP]
> **Deskripsi Logika Lengkap:**
>
> - **State open & selectedProduct**: Intinya, {open} mengontrol visibilitas modal, sedangkan {selectedProduct} mengontrol isi modal. Keduanya bekerja bersama untuk membuat satu modal bisa dipakai untuk dua fungsi sekaligus (create & edit).
> - **handleEdit**: Fungsi ini dipanggil saat user klik tombol edit pada salah satu baris tabel. Logikanya sederhana: ambil data produk yang diklik, masukkan ke state {selectedProduct}, lalu buka modal.
> - **handleCreate**: Fungsi ini dipanggil saat user klik tombol "Add Product". Logikanya: kosongkan {selectedProduct} (supaya modal tahu ini mode create, bukan edit), lalu buka modal.

---

### 📑 Column Definition & API

`Line 42`

```tsx
const columns = getColumns(handleEdit);
```

> [!NOTE]
> **Deskripsi Logika:**
>
> - Ini hanya memanggil fungsi `getColumns` dari file `columns.tsx` dan mengirimkan `handleEdit` sebagai callback. Nanti di dalam `columns.tsx`, fungsi `handleEdit` akan dipakai di tombol edit setiap baris.

---

### 🖥️ View Rendering (Main UI)

`Line 53-71`

```tsx
<div className="flex items-center justify-between space-y-2">
    <div>
        <h2 className="text-2xl font-bold tracking-tight">Products</h2>
        <p className="text-muted-foreground">Manage your products here.</p>
    </div>
    <div className="flex items-center space-x-2">
        <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
    </div>
</div>
<div className="mt-8">
    <DataTable columns={columns} data={products} />
</div>
<ProductModal
    open={open}
    onOpenChange={setOpen}
    product={selectedProduct}
/>
```

> [!TIP]
> **Deskripsi Detail:**
>
> - **Header**: Bagian header halaman yang berisi judul dan tombol tambah produk. Semua dibungkus dalam satu div dengan flexbox untuk mengatur layout horizontal.
> - **DataTable**: Bagian utama halaman yang berisi tabel. DataTable adalah komponen tabel generik yang menerima array kolom dan data, lalu merendernya menjadi tabel.
> - **ProductModal**: Komponen modal yang akan muncul saat user ingin menambah atau mengedit produk. Menerima props {open}, {onOpenChange}, dan {product}.

---

# 🟢 Products Form (Categories Component)

> [!TIP]
> **Deskripsi:**
> Digunakan untuk menampilkan form di create dan update.

### 🛠️ Hook: useForm

`Line 22-29`

```tsx
const { data, setData, post, put, processing, errors } = useForm({
    name: category?.name || '',
    slug: category?.slug || '',
    sort_order: category?.sort_order || 0,
    icon_url: null as File | null,
    _method: category ? 'PUT' : 'POST',
});
```

> [!IMPORTANT]
> **Deskripsi Logika:**
>
> - `useForm` adalah hook Inertia.js yang mengelola seluruh state form sekaligus — berbeda dengan useState biasa yang harus dibuat satu per satu.
> - Nilai awal langsung diisi dari category jika ada (mode edit), atau string kosong jika tidak (mode create).
> - `_method`: 'PUT' dikirim saat edit karena HTML form tidak mendukung method PUT secara native. Laravel membaca field ini untuk routing ke method yang benar.

---

### 📤 Form submission & Footer

`Line 38-47`

```tsx
const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault();
    if (category) {
        post(categoryRoutes.update.url(category.id), { forceFormData: true });
    } else {
        post(categoryRoutes.store.url());
    }
};
```

> [!IMPORTANT]
> **Deskripsi Detail:**
>
> - `e.preventDefault()` mencegah browser melakukan full page reload saat form disubmit.
> - Mode Edit menggunakan `post()` ke URL update dengan `forceFormData: true` (diperlukan karena ada file upload icon).
> - Disabled tombol saat `processing` untuk mencegah double-submit ke server.
