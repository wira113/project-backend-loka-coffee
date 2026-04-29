# 🎁 Booking Packages Management

> [!TIP]
> **Deskripsi Umum:**
> Booking Packages adalah template/blueprint untuk paket booking event. Admin define package options dengan pricing, durasi, kapasitas, benefits - kemudian customer memilih package saat booking.

---

## 📦 Data Structures (BookingPackage Model)

```php
class BookingPackage extends Model
{
    protected $fillable = [
        'name',             // "Gold Package", "Silver Reservation"
        'label',            // Badge text (contoh: "POPULAR", "BEST VALUE")
        'description',      // Detail benefit & what's included
        'duration_hour',    // Durasi booking (contoh: 2, 3, 4.5)
        'min_person',       // Minimal orang per booking
        'max_person',       // Maksimal orang per booking
        'max_capacity',     // Total available capacity (untuk stock control)
        'price_per_pax',    // Harga per orang dalam package
        'is_popular',       // Highlight di frontend (tag "POPULAR")
        'is_active',        // Bisa dibook atau tidak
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

**Field Details:**
- **name** (string): Package display name. Contoh: "Gold Private Package", "Standard Gathering"
- **label** (string): Marketing badge/label. Contoh: "PALING POPULER", "HEMAT", "VIP"
- **description** (text): Apa saja yang termasuk dalam package. Contoh: "Private room + catering + decoration"
- **duration_hour** (decimal): Berapa jam package berlangsung. Contoh: 2.5 jam, 3 jam, 4 jam
- **min_person** (integer): Minimal peserta per booking. Contoh: 5 orang minimum
- **max_person** (integer): Maksimal peserta per booking. Contoh: 30 orang maximum
- **max_capacity** (integer): Total available seats/kapasitas venue untuk package ini
- **price_per_pax** (decimal): Harga per orang. Contoh: Rp 250.000 per pax
- **is_popular** (boolean): Featured di frontend dengan "POPULAR" badge
- **is_active** (boolean): Apakah package ini sedang bisa dibook

---

## 💡 Package Strategy Examples

### **Example 1: Restaurant Tiered Pricing**
```
┌─────────────────────────────────────────┐
│ Silver Package (Entry Level)            │
├─────────────────────────────────────────┤
│ Duration: 2 jam                         │
│ Min Person: 5                           │
│ Max Person: 15                          │
│ Price/pax: Rp 150.000                   │
│ Total Range: Rp 750.000 - Rp 2.250.000 │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Gold Package (POPULAR)                  │
├─────────────────────────────────────────┤
│ Duration: 3 jam                         │
│ Min Person: 10                          │
│ Max Person: 25                          │
│ Price/pax: Rp 250.000                   │
│ Total Range: Rp 2.500.000 - Rp 6.250.000
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Platinum Package (Premium)              │
├─────────────────────────────────────────┤
│ Duration: 4 jam                         │
│ Min Person: 20                          │
│ Max Person: 50                          │
│ Price/pax: Rp 400.000                   │
│ Total Range: Rp 8.000.000 - Rp 20.000.000
└─────────────────────────────────────────┘
```

### **Example 2: Capacity Management**
```
Gold Package memiliki:
- Max capacity = 100 orang (venue limit)
- Max person per booking = 25 orang
- Jadi bisa handle max 4 concurrent bookings

Tracking:
- Booking 1: 15 orang → Remaining: 85
- Booking 2: 20 orang → Remaining: 65
- Booking 3: 25 orang → Remaining: 40
- Booking 4: 25 orang → Remaining: 15
- Booking 5 (25 orang): REJECT - tidak cukup capacity
```

---

## 🔧 Business Logic

### **Price Calculation**
```
Total Package Price = num_persons × price_per_pax

Example:
- Package: Gold (Rp 250.000/pax)
- Persons: 18
- Total: 18 × Rp 250.000 = Rp 4.500.000
```

### **Availability Validation**
```
Customer bisa memilih package jika:
✓ Package is_active = true
✓ num_persons >= package.min_person
✓ num_persons <= package.max_person
✓ Kapasitas tersedia untuk tanggal tersebut

Jika ada booking lain di tanggal sama:
- Check sum(booking.num_persons) + new_num_persons <= package.max_capacity
```

### **Duration Scheduling**
```
Package duration_hour digunakan untuk:
1. UI: Show how long the package lasts
2. Scheduling: Calculate end_time = booking_time + duration_hour
3. Conflict Detection: Check apakah slot tersedia
   - Example: 14:00-16:00 (2 jam) vs 15:30-18:00 (2.5 jam) = conflict
```

---

## 💾 Validation Rules (Admin Create/Edit)

```php
'name' => 'required|string|max:255|unique:booking_packages,name',
'label' => 'required|string|max:50',
'description' => 'required|string',
'duration_hour' => 'required|numeric|min:0.5',
'min_person' => 'required|integer|min:1',
'max_person' => 'required|integer|min:1',
'max_capacity' => 'required|integer|min:max_person',  // Capacity >= max_person per booking
'price_per_pax' => 'required|numeric|min:0',
'is_popular' => 'boolean',
'is_active' => 'boolean',
```

**Custom Validations:**
- max_person tidak boleh > max_capacity (logical)
- price_per_pax harus > 0
- duration_hour minimum 0.5 jam (30 menit)

---

## 🎯 Frontend Components

### **BookingPackageIndex (Admin)**
- Table columns: name, label, duration, min-max persons, capacity, price/pax, status, actions
- Visual indicators:
  - Popular badge (highlight Gold package)
  - Active/Inactive status
  - Capacity usage (15/100 available)
- Filters: by status (active/inactive), by popularity
- Actions: view, edit, activate/deactivate, delete

### **BookingPackageForm (Create/Edit)**
- Name input
- Label input (suggestions: POPULAR, BEST VALUE, NEW, etc)
- Description textarea (rich text)
- Duration input (hours) with decimal support
- Min person input
- Max person input
- Capacity input
- Price per pax input
- Popular toggle
- Active toggle
- Submit button

### **PackageCard (Frontend - Public)**
- Package name & label badge
- Duration displayed
- Price highlighted ("From Rp 2.500.000" = min_person × price)
- Person range displayed (10-25 people)
- Benefits description
- "Book Now" button
- POPULAR badge jika is_popular=true

---

## 📊 Revenue Insights

### **Package Performance Metrics**
```
Gold Package Analysis:
- Total bookings: 45
- Total revenue: Rp 562.500.000 (45 bookings × avg 50 people × 250k)
- Avg persons per booking: 18 orang
- Capacity utilization: 85%
- Popularity score: 4.8/5 ⭐
```

### **Pricing Strategy**
- Silver: Entry level (low commitment)
- Gold: Sweet spot (highest volume)
- Platinum: Premium (high margin)

---

## 🔐 Authorization

- **View List**: Public (customer) + Admin
- **View Detail**: Public (customer) + Admin
- **Create/Edit/Delete**: Admin only
- **Activate/Deactivate**: Admin only

---

## 📱 Customer Journey

```
Frontend Booking Flow:
1. Browse Packages → See all active packages dengan pricing
2. Select Package → Pick one dari available options
3. Input Date/Time → Choose when
4. Input Persons → Set how many (validate against min/max)
5. See Total Price → Preview: 18 × 250.000 = Rp 4.500.000
6. Proceed to Booking → Confirm detail
7. Booking Created → Status: pending (admin review)
```

---

## 🎨 UI/UX Best Practices

1. **Pricing Clarity**: Show "from Rp XXX" based on min_person
2. **Visual Hierarchy**: Highlight popular package dengan color/size
3. **Person Slider**: Use slider to select persons dengan live price update
4. **Comparison Table**: Side-by-side package comparison (Silver vs Gold vs Platinum)
5. **Capacity Warning**: Show if package almost fully booked
6. **Benefit Icons**: Visual icons untuk benefits (catering, decoration, etc)
