# 🪑 Seat Management System

> [!TIP]
> **Deskripsi Umum:**
> Seat Management adalah sistem manajemen kursi di Loka Coffee. Admin bisa define seat layout, dan customer bisa memilih seat saat ordering. System track seat availability untuk prevent double booking.

---

## 📦 Data Structures (Models)

### **Seat Model**

```php
class Seat extends Model
{
    protected $fillable = [
        'code',             // Unique seat identifier (A1, A2, B3, dst)
        'row',              // Baris (A, B, C, dst)
        'number',           // Nomor dalam baris (1, 2, 3, dst)
        'section',          // Zona/section dalam cafe (MAIN, VIP, WINDOW, dst)
        'is_active',        // Apakah seat available untuk booking
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'number' => 'integer',
    ];

    public function orderSeats(): HasMany { ... }    // Relasi ke OrderSeat
}
```

**Field Details:**
- **code** (string): Unique seat code. Contoh: "A1", "B3", "VIP-5"
  - Format: `${row}${number}` atau `${section}-${number}`
  - Auto-generate atau manual input
- **row** (char): Row identifier. Contoh: 'A', 'B', 'C', 'VIP'
- **number** (integer): Seat number dalam row. Contoh: 1, 2, 3, ..., 15
- **section** (string): Zona venue. Contoh: 'MAIN', 'VIP', 'WINDOW', 'CORNER'
  - Bisa untuk pricing differentiation (VIP seat lebih mahal)
- **is_active** (boolean): Apakah seat bisa dipilih customer
  - false jika: broken, reserved, atau tidak di-open

### **OrderSeat Model (Pivot Table)**

```php
class OrderSeat extends Model
{
    protected $fillable = [
        'order_id',         // Foreign key ke Order
        'seat_id',          // Foreign key ke Seat
    ];

    public function order(): BelongsTo { ... }       // Relasi ke Order
    public function seat(): BelongsTo { ... }        // Relasi ke Seat
}
```

**Purpose:** Track mana saja seats yang sudah di-book dalam suatu order.

---

## 💡 Seat Layout Design

### **Example 1: Simple Linear Layout**
```
Row A: [A1] [A2] [A3] [A4] [A5]
Row B: [B1] [B2] [B3] [B4] [B5]
Row C: [C1] [C2] [C3] [C4] [C5]
Row D: [D1] [D2] [D3] [D4] [D5]

Total: 20 seats
```

### **Example 2: Zoned Layout (Multi-section)**
```
WINDOW SECTION (Premium seating):
    [WIN-1] [WIN-2] [WIN-3] [WIN-4]

MAIN SECTION (Regular seating):
Row A: [A1] [A2] [A3] [A4] [A5]
Row B: [B1] [B2] [B3] [B4] [B5]
Row C: [C1] [C2] [C3] [C4] [C5]

VIP SECTION (Private):
    [VIP-1] [VIP-2] [VIP-3]

Total: 4 + 15 + 3 = 22 seats
```

---

## 🔧 Seat Selection Logic

### **During Checkout (Customer)**
```
1. Customer viewing seating map
2. Click seat → Show seat detail (code, section, price)
3. Seat marked as "selected" (optimistic update)
4. Add to cart → Order created with selected seats
5. Payment confirmation → OrderSeat records created
6. Seat marked as "booked" / unavailable
```

### **Availability Check**
```
Seat Status:
- AVAILABLE: is_active=true dan tidak ada OrderSeat record (atau OrderSeat.order.status=cancelled)
- BOOKED: Ada OrderSeat record dengan Order.status != cancelled
- INACTIVE: is_active=false (broken atau reserved by admin)

Show pada UI:
- Green: AVAILABLE (clickable)
- Red: BOOKED (not clickable)
- Gray: INACTIVE (disabled)
```

### **Conflict Prevention**
```
Race Condition Scenario:
Customer A: Click seat A1 (at same time) → Customer B
  ↓
Customer A: Complete payment → OrderSeat(A1) created
Customer B: Complete payment → OrderSeat(A1) created ❌ ERROR!

Solution: Database unique constraint + transaction
- Add UNIQUE(seat_id, order_id) in OrderSeat table
- Use DB transaction saat create OrderSeat
- Validate seat tidak sudah di-book sebelum insert
```

---

## 💾 Validation Rules

```php
// Create Seat (Admin)
'code' => 'required|string|unique:seats,code|max:20',
'row' => 'required|string|max:10',
'number' => 'required|integer|min:1',
'section' => 'required|string|max:50',
'is_active' => 'boolean',
```

---

## 🎯 Frontend Components

### **SeatingMap Component**
- Visual grid/map display semua seats
- Color coding: Available (green), Booked (red), Inactive (gray)
- Click seat untuk select/deselect
- Show seat code on hover
- Group by section dengan visual separation
- Legend: Available | Booked | Inactive

### **SeatSelector Modal**
- Show available seats
- Filter by section
- Multi-select support (untuk group booking)
- Show total selected seats
- Confirm button

### **SeatInfo Card**
- Seat code: A1
- Section: MAIN
- Available or Booked status
- Price (jika dynamic pricing)

### **SeatIndex (Admin)**
- Table: code, row, number, section, status, actions
- Filters: by section, by status (available/booked/inactive)
- Actions: activate/deactivate seat, view bookings
- Bulk actions: activate/deactivate multiple seats

### **SeatingMapBuilder (Admin)**
- Create seat layout manually atau via CSV import
- Define rows, sections
- Generate seats automatically (A1-A10, B1-B10, etc)
- Preview layout
- Save configuration

---

## 📊 Seat Analytics

### **Seat Utilization**
```
Total Seats: 50
Booked Seats: 35
Available Seats: 15
Utilization Rate: 35/50 = 70%
```

### **Section Performance**
```
MAIN Section:     15/20 booked (75% utilization)
VIP Section:      8/10 booked (80% utilization)
WINDOW Section:   12/15 booked (80% utilization)
CORNER Section:   0/5 booked (0% utilization)
```

### **Peak Hours**
```
12:00-14:00: 45/50 booked (90%)
14:00-16:00: 35/50 booked (70%)
16:00-18:00: 12/50 booked (24%)
18:00-20:00: 48/50 booked (96%)
```

---

## 🔐 Authorization

- **View Map**: Public (customer during checkout) + Admin
- **Select Seats**: Authenticated customer only
- **Create/Edit/Deactivate**: Admin only
- **View Analytics**: Admin only

---

## 📱 Customer Journey

```
Checkout Flow:
1. Browse seating map → See all available seats
2. Filter by section (optional) → Find preferred location
3. Click seats → Select (multiple possible)
4. See total selected: "3 seats selected"
5. Continue to payment → Selected seats reserved during checkout
6. Complete payment → Seats confirmed in order
7. Receipt show: "Your seats: A1, A2, B5"
```

---

## ⚠️ Edge Cases

1. **Seat Released on Payment Failure**:
   - Hold seats during checkout (15 min timeout)
   - If payment fails, release seats back
   - Problem: How to communicate timeout? 
   - Solution: Show countdown timer "Seat reserved for 14:23 more"

2. **Double Booking**:
   - Prevent via unique constraint + transaction
   - Fail gracefully: "Sorry, seat A1 just booked. Choose another"

3. **Bulk Seat Management**:
   - Admin add/remove seats
   - Import from CSV
   - Should auto-generate codes (A1-A20, B1-B20)

4. **Dynamic Pricing**:
   - Future: VIP seats could have different price
   - Current: Same price for all seats
   - Can be extended per section

5. **Reserved for Admin**:
   - Some seats marked as "reserved" for staff/family
   - is_active=false untuk seats ini

---

## 🎨 UI/UX Best Practices

1. **Visual Layout**: Seating map should match actual cafe layout
2. **Color Blind Friendly**: Don't rely only on color (add symbols)
3. **Responsive**: Map should fit mobile screen (zoom/pan)
4. **Touch Friendly**: Seats large enough for touch on mobile
5. **Feedback**: Show seat selected/deselected animation
6. **Accessibility**: Keyboard navigation for seats (arrow keys)
