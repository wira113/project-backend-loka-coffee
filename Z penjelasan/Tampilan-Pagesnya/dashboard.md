# 📊 Admin Dashboard

## 🎯 Deskripsi Lengkap

**Purpose:** Dashboard administratif terpusat yang menyajikan ringkasan real-time KPIs bisnis Loka Coffee untuk monitoring performa dan pengambilan keputusan.

> [!TIP]
> **Deskripsi Umum:**
> Halaman ini merupakan pusat kendali (Control Center) Loka Coffee. Menampilkan ringkasan statistik pendapatan, jumlah pelanggan, total pesanan, grafik tren penjualan 30 hari terakhir, hingga daftar aktivitas transaksi terbaru.

---

### 📦 Data Structures (Interfaces)

`Line 4-34`

```tsx
interface ChartData {
    date: string;
    total: number;
}

interface StatsData {
    totalRevenue: number;
    totalCustomers: number;
    totalOrders: number;
    conversionRate: string;
}

interface TrendsData {
    revenue: string;
    customers: string;
    orders: string;
    conversion: string;
}

interface RecentOrder {
    id: number;
    total_price: string | number;
    status: string;
    created_at: string;
    user: {
        name: string;
    };
}

interface PageProps {
    chartData: ChartData[];
    statsData: StatsData;
    trends: TrendsData;
    recentOrders: RecentOrder[];
}
```

> [!NOTE]
> **Deskripsi Lengkap:**
>
> #### **ChartData - Data Grafik Penjualan**
> - Merupakan array yang berisi data historis penjualan selama 30 hari terakhir.
> - Setiap item dalam array memiliki struktur:
>   - `date` (string): Tanggal dalam format tertentu (contoh: "Jan 1", "Jan 2", dst). Digunakan sebagai label X-axis pada area chart.
>   - `total` (number): Jumlah pesanan pada tanggal tersebut. Merupakan nilai numerik yang di-plot pada area chart.
> - Data ini diterima dari backend dan di-pass melalui props untuk di-render di komponen Recharts AreaChart.
> - Digunakan untuk visualisasi tren penjualan dalam bentuk grafik area dengan gradient emerald.
>
> #### **StatsData - Statistik Utama Dashboard**
> - Berisi 4 metrik kunci bisnis yang ditampilkan di kartu-kartu statistik:
>   - `totalRevenue` (number): Total pendapatan dalam Rupiah (contoh: 15000000). Akan di-format menggunakan `formatRp()` menjadi "Rp 15.000.000".
>   - `totalCustomers` (number): Jumlah pelanggan baru (contoh: 245). Di-convert ke string untuk ditampilkan di kartu.
>   - `totalOrders` (number): Total jumlah pesanan (contoh: 1250). Di-convert ke string untuk ditampilkan.
>   - `conversionRate` (string): Persentase konversi pengunjung menjadi pembeli (contoh: "12.5%"). Sudah dalam format string dari backend.
> - Tipe data menggunakan explicit typing untuk type safety dan autocompletion di IDE.
>
> #### **TrendsData - Data Persentase Tren**
> - Berisi persentase perubahan untuk setiap metrik statistik dibandingkan periode sebelumnya.
> - Semua properties bertipe `string` karena format adalah teks dengan prefix simbol:
>   - Format dengan `+`: Menunjukkan peningkatan (contoh: "+12.5%", "+3.2%")
>   - Format dengan `-`: Menunjukkan penurunan (contoh: "-5.1%", "-2.8%")
>   - Tanpa prefix atau "0%": Menunjukkan tidak ada perubahan
> - Setiap property sesuai dengan properti di StatsData:
>   - `revenue`: Tren perubahan total revenue
>   - `customers`: Tren perubahan jumlah pelanggan
>   - `orders`: Tren perubahan total pesanan
>   - `conversion`: Tren perubahan conversion rate
> - Data ini digunakan untuk styling dinamis di stat cards (warna hijau/merah) dan memberikan konteks bisnis kepada admin.
>
> #### **RecentOrder - Struktur Pesanan Terbaru**
> - Merupakan object yang merepresentasikan satu pesanan dari `recentOrders` array.
> - Properties dan kegunaannya:
>   - `id` (number): ID unik pesanan. Ditampilkan sebagai "Order #123" di UI.
>   - `total_price` (string | number): Total harga pesanan. Bisa berupa string atau number tergantung dari API. Di-format dengan `formatRp()` sebelum ditampilkan.
>   - `status` (string): Status pesanan (contoh: "pending", "confirmed", "delivered"). Di-display dalam lowercase format "Order #123 - pending".
>   - `created_at` (string): Tanggal dan waktu pemesanan dibuat (ISO format). Meskipun ada di interface, belum digunakan di UI saat ini.
>   - `user` (object): Nested object yang berisi informasi pelanggan:
>     - `name` (string): Nama lengkap pelanggan. Digunakan untuk:
>       - Menampilkan nama di baris pesanan
>       - Generate inisial 2 karakter untuk avatar (contoh: "John Doe" → "JO")
>       - Fallback ke "Unknown User" jika null/undefined
> - Nested object `user` memungkinkan relasi data dari database (order belongs to user).
>
> #### **PageProps - Props yang Diterima Component**
> - Merupakan interface untuk semua props yang di-pass dari backend ke component AdminDashboard.
> - Backend akan mengirim object dengan struktur:
>   ```json
>   {
>     "chartData": [...],      // Array ChartData[]
>     "statsData": {...},      // Object StatsData
>     "trends": {...},         // Object TrendsData
>     "recentOrders": [...]    // Array RecentOrder[]
>   }
>   ```
> - Props ini diterima melalui Inertia.js dan di-destructure pada function signature:
>   ```tsx
>   export default function AdminDashboard({ 
>     chartData,    // Array dari 30 data point grafik
>     statsData,    // 4 statistik utama
>     trends,       // 4 nilai tren persentase
>     recentOrders  // Array hingga 5 order terbaru
>   }: PageProps)
>   ```
> - Setiap data structure memiliki relasi spesifik dengan UI components yang akan menggunakannya.

---

### 💰 Utility: Format Rupiah

`Line 36-43`

```tsx
const formatRp = (value: number | string) => {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        maximumFractionDigits: 0 
    }).format(Number(value));
};
```

> [!NOTE]
> **Deskripsi Lengkap & Best Practices:**
>
> #### **Fungsi & Tujuan**
> - `formatRp()` adalah utility function yang mengkonversi nilai numerik menjadi format mata uang Rupiah sesuai standar Indonesia.
> - Dalam aplikasi Loka Coffee, fungsi ini digunakan di 2 tempat utama:
>   1. Memformat `totalRevenue` di stat card "Total Pendapatan" (contoh: 15000000 → "Rp 15.000.000")
>   2. Memformat `total_price` pada setiap pesanan di list "Aktivitas Terakhir" (contoh: 350000 → "Rp 350.000")
>
> #### **Cara Kerja Intl.NumberFormat**
> - `Intl.NumberFormat` adalah API bawaan JavaScript untuk pemformatan angka sesuai locale spesifik.
> - Konfigurasi yang digunakan:
>   - `'id-ID'`: Locale Indonesia. Memastikan separator (titik untuk ribuan, koma untuk desimal) sesuai standar Indonesia.
>   - `style: 'currency'`: Menyetel format sebagai mata uang (akan menambahkan prefix Rp).
>   - `currency: 'IDR'`: Spesifikasi mata uang Indonesian Rupiah.
>   - `maximumFractionDigits: 0`: **Sangat penting** - menghilangkan desimal. Format IDR tidak menampilkan sen (contoh: Rp 1.000.000 bukan Rp 1.000.000,00).
>
> #### **Contoh Output**
> ```
> Input: 15000000       → Output: "Rp 15.000.000"
> Input: "350000"       → Output: "Rp 350.000"
> Input: 1250000.75     → Output: "Rp 1.250.001" (dibulatkan)
> Input: 5000           → Output: "Rp 5.000"
> ```
>
> #### **Type Safety**
> - Parameter menerima `number | string` karena data dari backend bisa dalam 2 format:
>   - `number` (contoh: 15000000) - dari database hasil perhitungan
>   - `string` (contoh: "15000000") - dari API response atau form input
> - `Number(value)` melakukan type coercion untuk memastikan keduanya bisa diproses.
> - Return type adalah `string` yang sudah diformat, siap untuk ditampilkan di UI.
>
> #### **Alasan Menggunakan Utility Function**
> - **Reusability**: Daripada menulis `new Intl.NumberFormat(...)` di setiap tempat, cukup panggil `formatRp(nilai)`.
> - **Maintainability**: Jika suatu saat perlu mengubah format (contoh: menambahkan decimals), hanya perlu edit 1 tempat.
> - **Consistency**: Memastikan semua nilai rupiah di dashboard memiliki format yang konsisten.
> - **Readability**: Kode di JSX lebih mudah dibaca: `{formatRp(totalRevenue)}` vs `{new Intl.NumberFormat(...).format(totalRevenue)}`.

---

### 📈 Statistics Logic

`Line 45-57`

```tsx
const stats = [
    { 
        title: 'Total Pendapatan', 
        value: formatRp(statsData.totalRevenue), 
        icon: DollarSign, 
        trend: trends.revenue, 
        color: 'text-emerald-600' 
    },
    { 
        title: 'Pelanggan Baru', 
        value: statsData.totalCustomers.toString(), 
        icon: Users, 
        trend: trends.customers, 
        color: 'text-blue-600' 
    },
    { 
        title: 'Total Pesanan', 
        value: statsData.totalOrders.toString(), 
        icon: ShoppingBag, 
        trend: trends.orders, 
        color: 'text-orange-600' 
    },
    { 
        title: 'Konversi', 
        value: statsData.conversionRate, 
        icon: TrendingUp, 
        trend: trends.conversion, 
        color: 'text-purple-600' 
    },
];
```

> [!TIP]
> **Deskripsi Lengkap & Alur Data:**
>
> #### **Struktur Array & Tujuan**
> - Array `stats` berfungsi sebagai "blueprint" atau template untuk merender 4 kartu statistik utama dashboard.
> - Setiap object dalam array merepresentasikan 1 stat card yang akan ditampilkan.
> - Menggunakan array dengan `.map()` adalah best practice untuk menghindari duplikasi JSX.
>
> #### **Detail Setiap Property**
>
> **1. `title` (string)**
> - Label/judul yang ditampilkan di stat card.
> - Contoh: "Total Pendapatan", "Pelanggan Baru", "Total Pesanan", "Konversi".
> - Di-render sebagai `<span className="text-muted-foreground text-sm font-medium">{stat.title}</span>`.
>
> **2. `value` (string)**
> - Nilai yang ditampilkan di stat card dalam font besar.
> - **Proses formatting berbeda untuk setiap stat**:
>   - **Total Pendapatan**: `formatRp(statsData.totalRevenue)` → Dari 15000000 menjadi "Rp 15.000.000"
>   - **Pelanggan Baru**: `statsData.totalCustomers.toString()` → Dari 245 menjadi "245" (hanya convert ke string, no formatting)
>   - **Total Pesanan**: `statsData.totalOrders.toString()` → Dari 1250 menjadi "1250"
>   - **Konversi**: `statsData.conversionRate` → Sudah string dari backend "12.5%", langsung pakai
> - Mengapa berbeda? Karena setiap metric punya context bisnis yang berbeda:
>   - Rupiah perlu format mata uang untuk clarity
>   - Numbers (customers, orders) cukup ditampilkan as-is (bisa ditambah thousand separator di future jika perlu)
>   - Percentage sudah jadi string dari backend
> - Di-render sebagai `<span className="text-2xl font-bold">{stat.value}</span>`.
>
> **3. `icon` (React Component dari Lucide React)**
> - Icon visual yang ditampilkan di sudut kiri atas setiap stat card.
> - Setiap stat punya icon yang semantically appropriate:
>   - `DollarSign`: Untuk "Total Pendapatan" (simbol uang)
>   - `Users`: Untuk "Pelanggan Baru" (simbol orang/user)
>   - `ShoppingBag`: Untuk "Total Pesanan" (simbol tas belanja)
>   - `TrendingUp`: Untuk "Konversi" (simbol grafik naik)
> - Icon di-import dari library `lucide-react` di baris import:
>   ```tsx
>   import { LayoutGrid, Users, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';
>   ```
> - Digunakan dalam JSX sebagai React component: `<stat.icon className="size-5" />`.
>   - `stat.icon` adalah component reference yang di-render secara dinamis.
>   - `size-5` adalah Tailwind class untuk ukuran 5 (20px × 20px).
>
> **4. `trend` (string)**
> - Persentase perubahan metric ini dibandingkan periode sebelumnya.
> - Data berasal dari props `trends` yang dikirim backend.
> - Format: String dengan prefix simbol atau tanpa:
>   - `"+12.5%"`: Peningkatan 12.5% (positive trend)
>   - `"-3.2%"`: Penurunan 3.2% (negative trend)
>   - `"0%"`: Tidak ada perubahan (neutral)
> - Bukan hanya display - juga digunakan untuk **conditional styling** (lihat section View Rendering untuk detail warna dinamis).
>
> **5. `color` (Tailwind CSS Class String)**
> - Tailwind class yang menentukan warna icon dan background di stat card.
> - Setiap stat punya warna yang distinct untuk visual hierarchy:
>   - `'text-emerald-600'`: Warna hijau untuk revenue (emerald = prosperity/kemakmuran)
>   - `'text-blue-600'`: Warna biru untuk customers (blue = trust)
>   - `'text-orange-600'`: Warna oranye untuk orders (orange = action/energy)
>   - `'text-purple-600'`: Warna ungu untuk konversi (purple = premium/special)
> - Diterapkan pada icon container: `<div className={`rounded-lg bg-muted p-2 ${stat.color}`}>`
>
> #### **Alur Data: Backend → stats Array → UI**
> ```
> Backend Controller:
>   - Query totalRevenue, totalCustomers, totalOrders, conversionRate → statsData
>   - Query tren untuk masing-masing → trends
>   ↓
> Inertia.js Props:
>   - Pass statsData & trends ke component AdminDashboard
>   ↓
> Component JavaScript:
>   - stats array dibuat dengan data dari props
>   - Setiap stat.value di-format dari statsData
>   - Setiap stat.trend berasal dari trends props
>   ↓
> Rendering (.map()):
>   - Loop stats array
>   - Render setiap stat object menjadi 1 stat card JSX
>   - Total 4 stat cards di-render secara dinamis
> ```
>
> #### **Keuntungan Menggunakan Array + .map()**
> - **DRY (Don't Repeat Yourself)**: 1 JSX template, bukan 4 kartu identik yang di-copy-paste.
> - **Maintainability**: Ingin menambah stat card? Hanya perlu add 1 object ke array.
> - **Scalability**: Jika di future ada 10 metrics, struktur tetap sama, hanya tambah array items.
> - **Consistency**: Styling dan layout tetap uniform untuk semua cards.

---

### 🖥️ View Rendering (Main UI)

`Line 59-165`

> [!TIP]
> **Struktur JSX Return & Layout Philosophy:**
>
> Halaman AdminDashboard dibangun dengan **Container-based layout** menggunakan Tailwind CSS. Setiap section memiliki padding, gap, dan responsive breakpoints.
>
> #### **1️⃣ Header Section - Introduction & Title**
>
> ```tsx
> <div className="flex flex-1 flex-col gap-6 p-6">
>     <div className="flex flex-col gap-1">
>         <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
>         <p className="text-muted-foreground text-sm">
>             Selamat datang kembali di pusat kendali Loka Coffee.
>         </p>
>     </div>
> ```
>
> **Layout Analysis:**
> - `flex flex-1 flex-col`: Outer container adalah flex column yang mengambil full available height (`flex-1`)
> - `gap-6`: Spacing besar (24px) antara sections (header, stats grid, chart/recent orders grid)
> - `p-6`: Padding internal 24px di semua sisi
> - Dalam header inner div: `flex flex-col gap-1` → Vertical stack dengan minimal gap (4px) antara title dan subtitle
>
> **Typography:**
> - `<h1>`: Semantic heading element (penting untuk SEO dan screen readers)
>   - `text-2xl`: Size heading = 28px (medium-large untuk visual hierarchy)
>   - `font-bold`: Font weight 700 untuk emphasis
>   - `tracking-tight`: Letter spacing lebih rapat untuk premium look
> - `<p>`: Subtitle informatif
>   - `text-muted-foreground`: Warna abu-abu secondary (less prominent dari judul)
>   - `text-sm`: Font size lebih kecil (14px)
>
> **Functional Purpose:**
> - Memberikan context kepada admin bahwa ini adalah dashboard utama
> - Subtitle "Selamat datang kembali" memberikan personal touch
> - Ditempatkan di atas agar langsung terlihat saat page load
>
> ---
>
> #### **2️⃣ Statistics Cards Grid - KPI Visualization**
>
> ```tsx
> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
>     {stats.map((stat) => (
>         <div key={stat.title} className="bg-card text-card-foreground rounded-xl border p-6 shadow-sm transition-all hover:shadow-md">
>             <div className="flex items-center justify-between gap-2">
>                 <div className={`rounded-lg bg-muted p-2 ${stat.color}`}>
>                     <stat.icon className="size-5" />
>                 </div>
>                 <span className={`text-xs font-medium ${
>                     stat.trend.startsWith('+') ? 'text-emerald-600' : 
>                     stat.trend.startsWith('-') ? 'text-red-600' : 
>                     'text-muted-foreground'
>                 }`}>
>                     {stat.trend}
>                 </span>
>             </div>
>             <div className="mt-4 flex flex-col gap-1">
>                 <span className="text-muted-foreground text-sm font-medium">{stat.title}</span>
>                 <span className="text-2xl font-bold">{stat.value}</span>
>             </div>
>         </div>
>     ))}
> </div>
> ```
>
> **Grid Responsiveness:**
> - `grid gap-6`: CSS Grid dengan gap 24px antar cards
> - `md:grid-cols-2`: Pada breakpoint Tailwind `md` (768px+), tampilkan 2 kolom (2 card per baris)
> - `lg:grid-cols-4`: Pada breakpoint Tailwind `lg` (1024px+), tampilkan 4 kolom (semua card per 1 baris)
> - Default (mobile): 1 kolom (full width)
>
> **Responsive Breakdown:**
> ```
> Mobile (< 768px):   [Card1]
>                     [Card2]
>                     [Card3]
>                     [Card4]
>
> Tablet (768-1024): [Card1] [Card2]
>                    [Card3] [Card4]
>
> Desktop (1024+):   [Card1] [Card2] [Card3] [Card4]
> ```
>
> **Per Card JSX Structure:**
>
> **Outer Container:**
> - `bg-card`: Background color menggunakan CSS variable dari design system (default putih/light)
> - `text-card-foreground`: Text color default untuk card
> - `rounded-xl`: Border radius 12px (rounded corners untuk modern look)
> - `border`: Border line 1px dengan warna default
> - `p-6`: Padding internal 24px
> - `shadow-sm`: Subtle shadow untuk depth (bukan shadow berat)
> - `transition-all`: Enable smooth animation untuk interaksi
> - `hover:shadow-md`: Saat hover, shadow berubah jadi lebih tebal (elevation effect)
>
> **Icon Section (Top Row):**
> - `flex items-center justify-between gap-2`: Horizontal layout dengan icon di kiri, trend di kanan
> - **Icon Container** `rounded-lg bg-muted p-2 ${stat.color}`:
>   - `rounded-lg`: Slightly rounded corners (8px)
>   - `bg-muted`: Background warna muted/abu-abu
>   - `p-2`: Internal padding 8px (space around icon)
>   - `${stat.color}`: Dynamic Tailwind class yang ditambahkan (contoh: `text-emerald-600`)
>     - Ini membuat icon berwarna sesuai stat type
>     - Catatan: Color class ditambahkan ke container, bukan langsung ke icon
> - **Icon Element** `<stat.icon className="size-5" />`:
>   - `stat.icon`: Dynamic component reference (bisa DollarSign, Users, etc.)
>   - `.map()` memungkinkan rendering component secara dinamis
>   - `size-5`: Tailwind class untuk size 20px × 20px (perfect size untuk icon)
>
> - **Trend Badge** (Top Right):
>   - `text-xs`: Font size extra small (12px)
>   - `font-medium`: Font weight 500
>   - **Conditional Styling dengan Ternary Operator**:
>     ```tsx
>     {
>       stat.trend.startsWith('+') ? 'text-emerald-600'      // Hijau jika +
>       : stat.trend.startsWith('-') ? 'text-red-600'        // Merah jika -
>       : 'text-muted-foreground'                             // Abu-abu jika neutral
>     }
>     ```
>   - Contoh hasil:
>     - "+12.5%" → Tampil hijau (positive trend)
>     - "-3.2%" → Tampil merah (negative trend)
>     - "0%" → Tampil abu-abu (neutral)
>   - Pattern ini membantu admin dengan cepat identify metrics yang naik/turun
>
> **Content Section (Bottom):**
> - `mt-4`: Margin top 16px (space dari icon/trend section)
> - `flex flex-col gap-1`: Vertical stack untuk title dan value
> - **Title** `text-sm font-medium`:
>   - Ukuran 14px, font weight 500
>   - Warna `text-muted-foreground` (secondary text color)
>   - Contoh: "Total Pendapatan", "Pelanggan Baru"
> - **Value** `text-2xl font-bold`:
>   - Ukuran 28px (display size untuk emphasis)
>   - Font weight 700 (very bold)
>   - Warna default (high contrast untuk readability)
>   - Contoh: "Rp 15.000.000", "245"
>
> ---
>
> #### **3️⃣ Sales Chart + Recent Activity Grid - 7-Column Layout**
>
> ```tsx
> <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
>     {/* Chart Section - 4 columns */}
>     <div className="bg-card text-card-foreground rounded-xl border shadow-sm md:col-span-4 p-6 flex flex-col">
>         ...
>     </div>
>     {/* Recent Orders - 3 columns */}
>     <div className="bg-card text-card-foreground rounded-xl border shadow-sm md:col-span-3 p-6">
>         ...
>     </div>
> </div>
> ```
>
> **Grid Layout Strategy:**
> - Parent grid menggunakan `lg:grid-cols-7` → Pada desktop, total 7 kolom
> - Chart occupies `md:col-span-4` → 4 dari 7 kolom (57% width)
> - Recent orders occupies `md:col-span-3` → 3 dari 7 kolom (43% width)
> - Alasan 7 columns? Memberikan fleksibilitas pembagian 4:3 yang proporsional
>
> **Responsive Breakdown:**
> ```
> Mobile (< 768px):
>   [Chart - full width]
>   [Recent Orders - full width]
>   (Stacked vertical)
>
> Tablet (768-1024px):
>   md:grid-cols-2 membuat masing-masing md:col-span-4 dan md:col-span-3 di-overflow
>   (Pada kenyataannya, tetap stacked atau 1-1 layout)
>
> Desktop (1024px+):
>   [Chart ........................] [Recent Orders..]
>   (4 columns)                    (3 columns)
> ```
>
> **----- Chart (Ringkasan Penjualan) -----**
>
> ```tsx
> <div className="h-[300px] w-full mt-4">
>     <ResponsiveContainer width="100%" height="100%">
>         <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
> ```
>
> **Container Sizing:**
> - `h-[300px]`: Fixed height 300px (explicit height untuk chart)
> - `w-full`: Width 100% (fill parent container)
> - `mt-4`: Margin top 16px (space dari heading)
> - `ResponsiveContainer`: Recharts component yang auto-resize saat window berubah
>
> **AreaChart Props:**
> - `data={chartData}`: Array dari 30 data points dengan format `{ date: string, total: number }`
> - `margin={{ top: 5, right: 0, left: 0, bottom: 0 }}`: Internal margin dalam px
>   - Minimal margin karena content sudah terbatas
>
> **Gradient Definition:**
> ```tsx
> <defs>
>     <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
>         <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
>         <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
>     </linearGradient>
> </defs>
> ```
> - `<defs>`: SVG element untuk mendefinisikan reusable objects
> - `linearGradient`: Gradient yang berjalan vertikal (y1="0" ke y2="1")
> - `id="colorTotal"`: Reference ID yang digunakan oleh Area element (fill="url(#colorTotal)")
> - 2 color stops:
>   - Offset 5%: Warna hijau emerald (#10b981) dengan opacity 30% (semi-transparent)
>   - Offset 95%: Warna hijau emerald dengan opacity 0% (completely transparent)
>   - Hasil: Gradient dari hijau di atas ke transparent di bawah (depth effect)
>
> **Grid & Axes:**
> ```tsx
> <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
> ```
> - `strokeDasharray="3 3"`: Garis putus-putus (3px garis, 3px gap)
> - `vertical={false}`: Hanya horizontal grid lines (tidak ada vertikal)
> - `stroke="#e5e7eb"`: Warna garis abu-abu light (E5E7EB = Tailwind gray-200)
> - Tujuan: Membantu membaca values tanpa terlalu ramai
>
> ```tsx
> <XAxis 
>     dataKey="date"              // Ambil property 'date' dari setiap data point
>     axisLine={false}            // Hide axis line
>     tickLine={false}            // Hide tick marks
>     tick={{ fill: '#6b7280', fontSize: 12 }}  // Customize tick label
>     dy={10}                     // Offset Y untuk label (turun 10px)
>     minTickGap={20}             // Min gap antar tick untuk prevent crowding
> />
> ```
> - Styling: Text gray (#6b7280 = gray-500), size 12px
> - `minTickGap={20}`: Pada mobile/narrow screen, some date labels hilang untuk prevent overlap
>
> ```tsx
> <YAxis 
>     axisLine={false}
>     tickLine={false}
>     tick={{ fill: '#6b7280', fontSize: 12 }}
>     tickFormatter={(value) => value.toString()}  // Format tick value
>     width={40}                  // Fixed width untuk Y axis area (40px)
> />
> ```
> - `width={40}`: Reserve 40px untuk axis labels (contoh: "100", "200", dst)
> - `tickFormatter`: Convert numeric values ke string (contoh: 100 → "100")
>
> ```tsx
> <Tooltip
>     contentStyle={{ 
>         borderRadius: '8px', 
>         border: 'none', 
>         boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' 
>     }}
>     formatter={(value: any) => [value, 'Total Pesanan']}
>     labelStyle={{ color: '#374151', fontWeight: 'bold', marginBottom: '4px' }}
> />
> ```
> - Tooltip muncul saat hover chart
> - `contentStyle`: Custom styling tooltip box
>   - Rounded corners 8px, no border, shadow untuk depth
> - `formatter`: Customize label text yang ditampilkan
>   - Return `[value, 'Total Pesanan']` → "Total Pesanan: 123"
> - `labelStyle`: Styling label text (dark gray, bold, dengan spacing)
>
> ```tsx
> <Area 
>     type="monotone"         // Smooth curve (bukan straight lines)
>     dataKey="total"         // Ambil property 'total' untuk Y values
>     stroke="#10b981"        // Line color emerald
>     strokeWidth={2}         // Line thickness 2px
>     fillOpacity={1}         // Fill opacity 100% (gradient visible)
>     fill="url(#colorTotal)" // Apply gradient fill
> />
> ```
> - `type="monotone"`: Curve interpolation algorithm (smooth line, tidak jagged)
> - `stroke` & `strokeWidth`: Border line styling
> - `fill="url(#colorTotal)"`: Reference gradient yang di-define di `<defs>`
>
> **----- Recent Orders (Aktivitas Terakhir) -----**
>
> ```tsx
> <div className="flex flex-col gap-4">
>     {recentOrders.length > 0 ? recentOrders.map((order) => (
>         ...
>     )) : (
>         <div className="text-sm text-muted-foreground italic">Belum ada aktivitas.</div>
>     )}
> </div>
> ```
>
> **Conditional Rendering:**
> - `recentOrders.length > 0` → Jika ada orders, render list
> - Else → Render empty state message "Belum ada aktivitas."
> - Tujuan: Better UX, inform user kalau belum ada data
>
> **Per Order Item:**
> ```tsx
> <div key={order.id} className="flex items-center gap-4 border-b pb-3 last:border-0 last:pb-0">
>     <div className="size-10 rounded-full bg-muted flex items-center justify-center font-bold text-xs uppercase">
>         {order.user?.name ? order.user.name.substring(0, 2) : 'NN'}
>     </div>
> ```
> - `key={order.id}`: React key untuk list rendering (unique identifier)
> - `flex items-center gap-4`: Horizontal layout dengan 16px gap
> - `border-b pb-3 last:border-0 last:pb-0`: 
>   - `border-b`: Bottom border separator antar items
>   - `pb-3`: Padding bottom 12px
>   - `last:border-0`: Hilangkan border di item terakhir (aesthetic)
>   - `last:pb-0`: Hilangkan padding bottom di item terakhir
>
> **Avatar Section:**
> - `size-10`: Fixed size 40px × 40px (square base)
> - `rounded-full`: Membuat circle (border-radius 100%)
> - `bg-muted`: Background abu-abu
> - `flex items-center justify-center`: Center content horizontal & vertikal
> - `font-bold text-xs uppercase`: Bold, small text, uppercase
> - **Inisial Generation**: 
>   - `order.user?.name`: Optional chaining (safe access ke name)
>   - `.substring(0, 2)`: Ambil 2 karakter pertama (contoh: "John Doe" → "JO")
>   - Fallback ke "NN" (No Name) jika order.user atau name null/undefined
> - Contoh hasil: Avatar circular dengan "JO", "SA", "RM", dst.
>
> **User Info Section:**
> ```tsx
> <div className="flex-1 flex flex-col">
>     <span className="text-sm font-medium">{order.user?.name || 'Unknown User'}</span>
>     <span className="text-xs text-muted-foreground capitalize">
>         Order #{order.id} - {order.status}
>     </span>
> </div>
> ```
> - `flex-1`: Take remaining space (flex grow)
> - Name: Medium font, main text color
> - Order details:
>   - `text-xs`: Extra small font (12px)
>   - `text-muted-foreground`: Secondary text color
>   - `capitalize`: First letter uppercase (capitalize "pending" → "Pending")
>   - Format: "Order #123 - pending" (lowercase status)
>
> **Price Section:**
> ```tsx
> <span className="text-sm font-bold">{formatRp(order.total_price)}</span>
> ```
> - Right-aligned (flex item tanpa grow)
> - `text-sm font-bold`: 14px, bold weight
> - Formatted dengan `formatRp()` (contoh: "Rp 350.000")
> - Visual anchor point di right side untuk quick scanning price
---

### ✅ Visual Feedback & Trends

#### **Logic Penampilan Tren (Stat Cards) - Conditional Color Styling**

**Ternary Operator Logic:**
```tsx
stat.trend.startsWith('+') ? 'text-emerald-600' : 
stat.trend.startsWith('-') ? 'text-red-600' : 
'text-muted-foreground'
```

**Cara Kerja:**
- Memeriksa karakter pertama dari string trend (`stat.trend`)
- `stat.trend.startsWith('+')`: Jika diawali dengan `+`
  - **Hasil**: Class `text-emerald-600` → Warna hijau (#10b981)
  - **Makna**: Tren positif (metric naik)
  - **Contoh**: "+12.5%" tampil hijau
  - **UX Benefit**: Green = good/growth (psychology warna)
  
- `stat.trend.startsWith('-')`: Jika diawali dengan `-`
  - **Hasil**: Class `text-red-600` → Warna merah (#dc2626)
  - **Makna**: Tren negatif (metric turun)
  - **Contoh**: "-3.2%" tampil merah
  - **UX Benefit**: Red = warning/decline (psychology warna)
  
- Else (default):
  - **Hasil**: Class `text-muted-foreground` → Warna abu-abu
  - **Makna**: Tidak ada perubahan atau data neutral
  - **Contoh**: "0%" tampil abu-abu
  - **UX Benefit**: Gray = stable/neutral (psychology warna)

**Backend Data Format:**
- Dari backend, trend dikirim sebagai string:
  - Database query: `(current - previous) / previous * 100`
  - Format: Jika positif, prefix "+"; jika negatif, prefix "-"; ditambah "%"
  - Contoh response:
    ```json
    {
      "revenue": "+15.5%",
      "customers": "-2.1%", 
      "orders": "+8.3%",
      "conversion": "0%"
    }
    ```

**Implementasi di Component:**
- Trend value ditampilkan di top-right setiap stat card
- Font size `text-xs` (12px) agar tidak dominan vs main value
- Font weight `font-medium` (500) untuk visibility
- Styling applied: `<span className={`text-xs font-medium ${colorClass}`}>{stat.trend}</span>`

---

#### **Layout Responsiveness - Breakpoint Strategy**

**Tailwind CSS Breakpoints:**
- Tailwind menggunakan mobile-first approach (default styles → mobile)
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

**Stats Grid Responsive:**
```
Default (mobile):     lg:grid-cols-4 → 1 column (tidak ada prefix berarti default)
md breakpoint:        md:grid-cols-2 → 2 columns
lg breakpoint:        lg:grid-cols-4 → 4 columns
```

**Visual Progression:**
```
📱 Mobile (< 768px):
┌─────────────────────┐
│    STAT CARD 1      │  Full width
├─────────────────────┤
│    STAT CARD 2      │  100% width, stacked
├─────────────────────┤
│    STAT CARD 3      │
├─────────────────────┤
│    STAT CARD 4      │
└─────────────────────┘

📱 Tablet (768px - 1024px):
┌──────────────┬──────────────┐
│  STAT CARD 1 │  STAT CARD 2 │  2 columns, wrap
├──────────────┼──────────────┤
│  STAT CARD 3 │  STAT CARD 4 │
└──────────────┴──────────────┘

🖥️ Desktop (1024px+):
┌────────────┬────────────┬────────────┬────────────┐
│ STAT CARD  │ STAT CARD  │ STAT CARD  │ STAT CARD  │  4 columns, all on 1 row
└────────────┴────────────┴────────────┴────────────┘
```

**Chart + Recent Orders Responsive:**
```
Default (mobile):
┌──────────────────────────┐
│       CHART (100%)       │  Stacked vertically
├──────────────────────────┤
│  RECENT ORDERS (100%)    │
└──────────────────────────┘

md breakpoint (768px):
Masih ambiguous dengan md:grid-cols-2
Sebenarnya col-span (4 + 3 = 7) tidak divide evenly 2, jadi layout mungkin
tidak perfect di tablet.

lg breakpoint (1024px+):
┌──────────────────────────────┬───────────────────┐
│      CHART (4/7 = 57%)       │ ORDERS (3/7=43%)  │  Side-by-side
└──────────────────────────────┴───────────────────┘
```

**Why 7-Column Grid?**
- `lg:grid-cols-7` memberikan granularity lebih dibanding standard 12 columns
- 4 + 3 = 7 memberikan rasio 57:43 yang proporsional
- Chart (60%) slightly lebih lebar dari recent orders (40%) untuk emphasis
- 12-column grid: 4 + 3 = 7 (ambiguous), 6 + 6 = 12 (equal, not ideal)

**Accessibility Implications:**
- Mobile first approach ensure content readable pada semua screen sizes
- Stacking content vertically on mobile prevent horizontal scroll
- Desktop wide layout maximize information density

---

#### **UX Design Principles Applied**

**1. Visual Hierarchy:**
- Header (largest, boldest) → Stats cards (medium, colorful) → Chart & list (detailed)
- Main values dalam stat cards adalah `text-2xl font-bold` (dominan)
- Trend badges adalah `text-xs` (supporting info, less prominent)
- Labels adalah `text-sm font-medium` (secondary)

**2. Color Psychology:**
- Green (emerald) = positive/revenue/growth
- Blue = trust/users
- Orange = action/orders/energy
- Purple = premium/conversion
- Gray = neutral/muted/secondary info

**3. Interaction & Feedback:**
- `hover:shadow-md` pada stat cards memberikan visual feedback saat hover
- Smooth `transition-all` untuk animasi transisi shadow
- Tooltip pada chart untuk detailed info on hover

**4. Information Scannability:**
- Admin dapat dengan cepat scan 4 KPIs di atas
- Warna trend (hijau/merah) instant signal naik/turun
- Chart area visual untuk trend line 30 hari
- Recent orders list terbaru transactions untuk quick action

**5. Data Density:**
- Balanced: Tidak terlalu crowded (spacing dengan gap-6), tapi info lengkap
- Large value (text-2xl) membuat metric mudah dibaca dari jarak jauh
- Grouped layout (header → stats → chart+list) organize info logically
