# 🏨 Booking Management System

> [!TIP]
> **Deskripsi Umum:**
> Modul Booking adalah sistem manajemen reservasi untuk event/gathering di Loka Coffee. Customer bisa booking space dengan package tertentu, dan admin bisa view, manage, dan update status booking.

---

## 📦 Data Structures (Models & Interfaces)

### **Booking Model**

```php
class Booking extends Model
{
    protected $fillable = [
        'user_id',          // User yang booking (nullable jika anonymous booking)
        'package_id',       // BookingPackage yang dipilih
        'customer_name',    // Nama customer (untuk keperluan internal)
        'customer_email',   // Email untuk konfirmasi
        'customer_phone',   // Phone untuk follow-up
        'booking_date',     // Tanggal event
        'booking_time',     // Waktu mulai event
        'num_persons',      // Jumlah orang yang akan datang
        'total_price',      // Harga total = num_persons * price_per_pax
        'notes',            // Catatan khusus dari customer
        'status',           // pending, confirmed, completed, cancelled
        'payment_method',   // COD, bank transfer, e-wallet
        'payment_proof',    // Path ke file bukti pembayaran
    ];

    protected $casts = [
        'booking_date' => 'date',
        'num_persons' => 'integer',
        'total_price' => 'decimal:2',
    ];

    // Relationships
    public function user(): BelongsTo { ... }        // Relasi ke User
    public function package(): BelongsTo { ... }     // Relasi ke BookingPackage
}
```

**Field Details:**
- **user_id** (nullable): Foreign key ke User jika customer adalah member, bisa null untuk anonymous booking
- **package_id**: Foreign key ke BookingPackage (required)
- **customer_name** (string): Nama pihak yang booking
- **customer_email** (string): Email untuk notification
- **customer_phone** (string): Phone untuk follow-up
- **booking_date** (date): Tanggal event dijadwalkan (format: YYYY-MM-DD)
- **booking_time** (time): Jam mulai event (format: HH:MM)
- **num_persons** (integer): Jumlah orang. Must be between package.min_person dan package.max_person
- **total_price** (decimal): Auto-calculated: num_persons × package.price_per_pax
- **notes** (text): Permintaan khusus customer (dekorasi, menu khusus, dll)
- **status** (enum): pending → confirmed → completed, atau pending → cancelled
- **payment_method** (string): Cara pembayaran
- **payment_proof** (string): Path ke bukti pembayaran untuk verifikasi

### **BookingPackage Model**

```php
class BookingPackage extends Model
{
    protected $fillable = [
        'name',             // "Gold Package", "Silver Package"
        'label',            // Badge label untuk marketing
        'description',      // Deskripsi benefit package
        'duration_hour',    // Durasi booking (misal: 2.5 jam)
        'min_person',       // Minimal person untuk package ini
        'max_person',       // Maksimal person yang bisa per booking
        'max_capacity',     // Total seat capacity untuk package
        'price_per_pax',    // Harga per orang
        'is_popular',       // Highlight package yang populer
        'is_active',        // Status package (bisa dibook atau tidak)
    ];

    protected $casts = [
        'duration_hour' => 'decimal:1',
        'min_person' => 'integer',
        'max_person' => 'integer',
        'max_capacity' => 'integer',
        'price_per_pax' => 'decimal:2',
        'is_popular' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function bookings(): HasMany { ... }      // Relasi ke Booking
}
```

---

## 🔧 Booking Lifecycle

### **1. Customer Booking (Frontend)**
- Select package → Input date/time → Input num_persons → Confirm price
- Price calculation: `num_persons × package.price_per_pax`
- Validation: num_persons harus between min_person & max_person
- Create booking dengan status "pending"

### **2. Admin Dashboard (Booking Index)**
- Query: `Booking::with(['user', 'package'])->latest()->get()`
- Table columns: customer_name, package, booking_date, status, actions
- Filters: by status, date range, package
- Actions: view, edit status, approve, reject

### **3. Admin View Booking Details (Show)**
- Display all booking info: customer, package, date/time, persons, notes
- Show payment proof if uploaded
- Edit fields: status, notes

### **4. Admin Manage Booking (Edit Status)**
- Change status: pending → confirmed
- Change status: pending → cancelled
- Add notes
- Confirm payment received

### **5. Status Flow**

```
pending ─(confirm)─→ confirmed ─(complete)─→ completed
    └─(reject)─→ cancelled

pending = belum dikonfirmasi admin
confirmed = sudah dikonfirmasi, customer siap datang
completed = event sudah selesai
cancelled = booking dibatalkan
```

---

## 💾 Validation Rules

```php
// Create Booking (Frontend)
'package_id' => 'required|exists:booking_packages,id',
'customer_name' => 'required|string|max:255',
'customer_email' => 'required|email',
'customer_phone' => 'required|string|max:20',
'booking_date' => 'required|date|after:today',  // Hanya booking di masa depan
'booking_time' => 'required|date_format:H:i',
'num_persons' => 'required|integer|min:1',
'notes' => 'nullable|string',

// Update Status (Admin)
'status' => 'required|in:pending,confirmed,completed,cancelled',
'notes' => 'nullable|string',
```

---

## 📊 Business Logic

### **Price Calculation**
```
Total Price = num_persons × package.price_per_pax

Example:
- Package: Gold Package (Rp 200.000 per pax)
- Persons: 15
- Total: 15 × Rp 200.000 = Rp 3.000.000
```

### **Availability Check**
- num_persons tidak boleh kurang dari package.min_person
- num_persons tidak boleh lebih dari package.max_person
- Package harus is_active = true
- Booking date harus di masa depan

### **Payment Flow**
- Customer melakukan transfer pembayaran ke rekening Loka Coffee
- Customer upload bukti transfer
- Admin verifikasi & update status ke "confirmed"
- Alternatif: COD (bayar di tempat)

---

## 🎯 Frontend Components

### **BookingForm (Create)**
- Package selector dengan daftar available packages
- Date & time picker (hanya hari kerja & jam operasional)
- Person counter (with min/max validation)
- Real-time price calculation preview
- Customer info fields (name, email, phone)
- Notes textarea untuk request khusus
- Submit button

### **BookingIndex (Admin)**
- Table: customer_name, package_name, booking_date, num_persons, total_price, status, actions
- Status badge dengan warna berbeda (pending=yellow, confirmed=green, cancelled=red)
- Filter: by status, date range
- Search: by customer_name
- Actions: view detail, edit, change status, delete

### **BookingShow (Detail)**
- Display semua booking info
- Payment proof preview
- Timeline: dibuat kapan, dikonfirmasi kapan, selesai kapan
- Admin notes section

### **BookingForm (Edit - Admin)**
- Edit status dropdown
- Add/edit admin notes
- View payment proof
- Submit button untuk update

---

## 🔐 Authorization

- **View List**: Admin only
- **View Detail**: Admin + owner (jika logged in)
- **Create**: Public (customer)
- **Edit Status**: Admin only
- **Delete**: Admin only

---

## 📧 Notifications

- **Create**: Send confirmation email ke customer & admin
- **Status Changed**: Email notification ke customer
- **Pending Reminder**: Cron job untuk reminder pending bookings

---

## 📈 Reporting

- Total bookings per bulan
- Revenue per month (sum of total_price)
- Popular packages
- Cancellation rate
- Average person per booking
