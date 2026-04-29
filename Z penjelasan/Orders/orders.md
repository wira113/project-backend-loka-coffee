# 📊 Orders Index

> [!TIP]
> **Deskripsi:**
> File ini adalah halaman index order di admin panel yang menampilkan daftar semua order dalam bentuk tabel. Berbeda dengan Products Index yang memiliki tombol "Add Product", halaman ini tidak memiliki tombol tambah — order hanya bisa dibuat oleh customer lewat frontend. Admin hanya bisa melihat dan mengelola order yang sudah masuk.

---

### 📍 Breadcrumbs

`Line 10-19`

```tsx
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Orders', href: orderRoutes.index.url() },
];
```

> [!NOTE]
> **Deskripsi:**
>
> - Navigasi breadcrumb yang tampil di bagian atas halaman: Dashboard > Orders.
> - Dideklarasikan di luar komponen karena tidak butuh akses ke variable apapun — nilainya selalu tetap tidak berubah.
> - `orderRoutes.index.url()` menghasilkan URL halaman index order secara dinamis dari helper routes, bukan ditulis hardcode '/admin/orders'.

---

### 🔧 Props Definition

`Line 21-23`

```tsx
interface Props {
    orders: Order[];
}
```

> [!NOTE]
> **Deskripsi:**
>
> - Mendefinisikan tipe data yang diterima dari Laravel via Inertia sebagai props.
> - `orders`: array semua order yang sudah di-eager load relasinya (user, discount, orderSeats.seat) dari method index() di OrderController.
> - Berbeda dengan Products Index yang menerima dua props (products + categories), Orders Index hanya menerima satu props — tidak butuh categories karena tidak ada form tambah order di halaman ini.

---

### 📂 Modal Management

`Line 25-32`

```tsx
const [open, setOpen] = useState(false);
const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

const handleManage = (order: Order) => {
    setSelectedOrder(order);
    setOpen(true);
};
```

> [!TIP]
> **Deskripsi Penting:**
>
> - `open`: mengontrol visibilitas OrderManageModal (true = tampil, false = tersembunyi).
> - `selectedOrder`: menyimpan data order yang sedang dikelola di modal. Null saat modal belum dibuka.
> - `handleManage`: dipanggil saat user klik tombol "Manage" di salah satu baris tabel. Mengisi selectedOrder dengan data order yang diklik, lalu membuka modal.
> - Berbeda dengan Products Index yang punya handleEdit dan handleCreate terpisah, Orders Index hanya punya handleManage — tidak ada mode create karena admin tidak bisa membuat order baru.

---

### 📑 Column Definition

`Line 34`

```tsx
const columns = getColumns(handleManage);
```

> [!NOTE]
> **Deskripsi:**
>
> - Memanggil fungsi getColumns dari columns.tsx dan mengirimkan handleManage sebagai callback.
> - Di dalam columns.tsx, handleManage akan dipakai di tombol "Manage" setiap baris agar bisa memicu pembukaan modal dengan data order yang benar.
> - Hasilnya adalah array ColumnDef yang siap dikirim ke komponen DataTable.

---

### 🖥️ View Rendering (Return)

`Line 36-55`

```tsx
return (
    <AppLayout breadcrumbs={breadcrumbs}>
        <Head title="Orders" />
        <div className="flex items-center justify-between space-y-2">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Orders</h2>
                <p className="text-muted-foreground">
                    Manage customer orders and transaction history.
                </p>
            </div>
        </div>
        <div className="mt-8">
            <DataTable columns={columns} data={orders} />
        </div>
        <OrderManageModal
            open={open}
            onOpenChange={setOpen}
            order={selectedOrder}
        />
    </AppLayout>
);
```

> [!TIP]
> **Deskripsi Struktur:**
>
> - `AppLayout` membungkus seluruh halaman dengan sidebar, header, dan breadcrumb.
> - Header halaman hanya berisi judul dan deskripsi — tidak ada tombol "Add Order" karena order tidak bisa dibuat dari admin panel.
> - `DataTable` menerima `columns` (definisi kolom) dan `data` (array orders dari Laravel) lalu merendernya menjadi tabel interaktif.
> - `OrderManageModal` ditempatkan di luar DataTable tapi masih di dalam AppLayout. Menerima tiga props:
>     - `open`: apakah modal ditampilkan.
>     - `onOpenChange`: callback untuk menutup modal — langsung menggunakan setOpen tanpa wrapper function.
>     - `order`: data order yang sedang dikelola, diisi oleh handleManage saat user klik tombol Manage di baris tabel.

---

# 🏛️ Orders Columns

> [!TIP]
> **Deskripsi Utama:**
> File ini mendefinisikan struktur dan tampilan setiap kolom pada tabel order di halaman admin. Sama seperti Products Columns, file ini tidak merender tabel secara langsung — ia hanya memberitahu DataTable apa yang harus ditampilkan di setiap kolom. Kolom yang didefinisikan: Order ID, Customer, Type, Seats, Total (dengan breakdown harga), Status, Date, dan Actions.

---

### ⚙️ getColumns Function

`Line 17-19`

```tsx
export const getColumns = (
    onManage: (order: Order) => void,
): ColumnDef<Order>[] => [...]
```

> [!NOTE]
> **Deskripsi:**
>
> - `getColumns` adalah fungsi yang mengembalikan array definisi kolom, bukan komponen React.
> - Menerima satu parameter: `onManage` — callback yang dipanggil saat user klik tombol Manage.
> - Callback ini dikirim dari halaman index (parent) sehingga kolom bisa memicu pembukaan modal dari luar dirinya sendiri.
> - Berbeda dengan Products Columns yang menerima onEdit, di sini namanya `onManage` karena admin tidak mengedit data order secara penuh — hanya mengelola statusnya.

---

### 🆔 Column: Order ID

`Line 20-26`

```tsx
{
    accessorKey: 'id',
    header: 'Order ID',
    cell: ({ row }) => (
        <div className="font-mono">#{row.getValue('id')}</div>
    ),
},
```

> [!NOTE]
> **Deskripsi:**
>
> - Menampilkan ID order dengan format #18, #17, dst.
> - `font-mono`: menggunakan font monospace agar angka ID terlihat lebih rapi dan konsisten.
> - Tanda `#` ditambahkan manual di depan ID agar tampak seperti nomor order, bukan sekadar angka biasa.

---

### 👤 Column: Customer & Type

`Line 27-30`

```tsx
{
    accessorKey: 'user.name',
    header: 'Customer',
},
{
    accessorKey: 'order_type',
    header: 'Type',
    cell: ({ row }) => (
        <Badge variant="outline" className="capitalize">{type}</Badge>
    ),
},
```

> [!TIP]
> **Deskripsi:**
>
> - `user.name`: dot notation untuk mengakses nested object — react-table mendukung ini secara built-in. Relasi user harus di-eager load dari Laravel agar tersedia.
> - `order_type`:ditampilkan sebagai Badge dengan variant outline dan className capitalize agar huruf pertama otomatis kapital (dine_in → Dine_in).

---

### 🪑 Column: Seats

`Line 40-58`

```tsx
{
    id: 'seats',
    header: 'Seats',
    cell: ({ row }) => {
        const seats = row.original.order_seats;
        // logic rendering badges...
    },
},
```

> [!TIP]
> **Deskripsi Detail:**
>
> - Menggunakan `id` (bukan accessorKey) karena data tidak diakses dari field tunggal — butuh logika custom untuk merender banyak badge sekaligus.
> - `row.original` digunakan untuk mengakses seluruh object order, karena order_seats adalah array nested.
> - Dua kondisi guard di awal: `!seats` (relasi tidak dimuat) atau `seats.length === 0` (misal order delivery) → tampilkan tanda "-".
> - Setiap kursi ditampilkan sebagai Badge format "B-2" (row-number).

---

### 💰 Column: Total / Pricing

`Line 59-115`

```tsx
{
    id: 'pricing',
    header: 'Total',
    cell: ({ row }) => {
        // ... calculation breakdown ...
    },
},
```

> [!IMPORTANT]
> **Deskripsi Breakdown Harga:**
>
> - Kolom ini menampilkan breakdown harga lengkap per order, bukan hanya grand total saja.
> - Semua nilai dari database bertipe string sehingga perlu `parseFloat()` sebelum bisa dihitung.
> - `fmt()`: fungsi helper lokal yang memformat angka ke Rupiah dengan locale id-ID tanpa desimal.
> - Tampilan mencakup: Subtotal, Diskon (dengan badge kode), Pajak & Biaya Layanan, Divider, dan Grand Total (font-semibold).

---

### 🚥 Column: Status

`Line 116-133`

```tsx
{
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
        // badge color variants...
    },
},
```

> [!TIP]
> **Deskripsi Warna Status:**
>
> - Status order ditampilkan sebagai Badge dengan warna berbeda:
>     - `pending` → secondary (abu-abu)
>     - `processing` → default (hitam)
>     - `completed` → outline (transparan)
>     - `cancelled` → destructive (merah)
