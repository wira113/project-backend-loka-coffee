# 📂 Categories: Index, Columns, & Form

> [!TIP]
> **Ringkasan:**
> Dokumentasi ini mencakup pengelolaan kategori menu di admin panel, yang dibagi menjadi tiga bagian teknis utama: Index, Columns (tabel), dan Form.

---

# 🟢 Categories Index

> [!TIP]
> **Deskripsi:**
> Halaman utama untuk manajemen kategori di admin panel. Berfungsi menampilkan daftar kategori dan menyediakan akses untuk menambah atau mengedit data.

### 📍 Navigasi: Breadcrumbs

`Line 11-20`

```tsx
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Categories', href: '/admin/categories' },
];
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - Ini adalah navigasi breadcrumb — penunjuk posisi user di dalam aplikasi, biasanya tampil di bagian atas halaman seperti ini: Dashboard > Categories. Jadi sistem breadcrumb ini akan mempermudah user untuk navigasi di dalam aplikasi.

### 🔧 Props & State Definition

`Line 22-29`

```tsx
interface Props {
    categories: Category[];
}

const [open, setOpen] = useState(false);
const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> - **Props**: TypeScript akan error jika categories tidak dikirim atau formatnya salah. Developer juga langsung tahu data apa saja yang dibutuhkan halaman ini.
> - **State Logika**: Intinya, {open} mengontrol visibilitas modal, sedangkan {selectedCategory} mengontrol isi modal. Keduanya bekerja bersama untuk membuat satu modal bisa dipakai untuk dua fungsi sekaligus (create & edit).

---

# 🟢 Categories Columns

> [!TIP]
> **Deskripsi:**
> Mendefinisikan struktur dan tampilan setiap kolom pada tabel kategori.

### 🖼️ Kolom: Icon

`Line 18-34`

```tsx
{
    id: 'icon',
    header: 'Icon',
    cell: ({ row }) => {
        const category = row.original;
        return category.icon_url ? (
            <img src={category.icon_url} className="h-10 w-10 rounded-md object-cover" />
        ) : (
            <div className="bg-muted ...">N/A</div>
        );
    },
}
```

> [!NOTE]
> **Deskripsi Logika:**
>
> - `category.icon_url ? (...) : (...)` — ternary operator untuk menampilkan gambar jika ada, atau teks "N/A" jika tidak ada.
> - `className="h-10 w-10 rounded-md object-cover"` — styling untuk gambar agar ukurannya pas dan terlihat bagus.

### ⚙️ Kolom: Actions

`Line 48-88`

```tsx
<DropdownMenuItem onClick={() => onEdit(category)}>
    <Pencil className="mr-2 h-4 w-4" /> Edit
</DropdownMenuItem>
<DropdownMenuItem className="text-red-600" onClick={() => { ... router.delete(...) }}>
    <Trash2 className="mr-2 h-4 w-4" /> Delete
</DropdownMenuItem>
```

> [!IMPORTANT]
> **Deskripsi Logika:**
>
> - **Edit**: memanggil fungsi `onEdit` dengan mengirimkan data kategori yang bersangkutan.
> - **Delete**: memanggil `router.delete` untuk menghapus kategori setelah konfirmasi user (`confirm`).

---

# 🟢 Categories Form

> [!TIP]
> **Deskripsi:**
> Komponen form untuk input data kategori. Digunakan untuk mode tambah baru maupun edit.

### 🛠️ Hook: useForm

`Line 20-28`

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
> - **data**: objek yang menyimpan data form.
> - **setData**: fungsi untuk mengubah nilai data form.
> - **\_method**: hidden field untuk menentukan method HTTP (PUT untuk update, POST untuk create). Ini diperlukan karena Laravel perlu tahu cara memproses request saat mengunggah file.
