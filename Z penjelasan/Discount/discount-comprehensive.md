# 💰 Discount Code Management

> [!TIP]
> **Deskripsi Umum:**
> Modul Discount adalah sistem manajemen kode diskon untuk order. Admin bisa membuat kode diskon dengan tipe fixed amount atau percentage, set tanggal aktif, limit penggunaan, dan minimum order requirement.

---

## 📦 Data Structures (Discount Model)

```php
class Discount extends Model
{
    protected $fillable = [
        'code',             // Kode unik (contoh: "WELCOME50", "NEWCUSTOMER")
        'type',             // fixed_amount atau percentage
        'value',            // Nilai diskon (Rp 50.000 atau 10%)
        'min_order',        // Minimum order amount untuk apply diskon
        'max_discount',     // Maksimal diskon yang bisa di-deduct
        'usage_limit',      // Berapa kali bisa dipakai (null = unlimited)
        'used_count',       // Berapa kali sudah dipakai (auto-increment)
        'starts_at',        // Tanggal mulai berlaku
        'expires_at',       // Tanggal berakhir
        'is_active',        // Status aktif/non-aktif
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'min_order' => 'decimal:2',
        'max_discount' => 'decimal:2',
        'used_count' => 'integer',
        'usage_limit' => 'integer',
        'is_active' => 'boolean',
        'starts_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    public function orders(): HasMany { ... }        // Relasi ke Order
}
```

**Field Details:**
- **code** (string): Kode diskon unique. Uppercase, alphanumeric only. Contoh: "SUMMER20", "FLASH50"
- **type** (enum): 
  - "fixed_amount": Diskon flat (contoh: Rp 50.000 off)
  - "percentage": Diskon persentase (contoh: 15% off)
- **value** (decimal): 
  - Jika type=fixed_amount: value dalam Rupiah (contoh: 50000 = Rp 50.000)
  - Jika type=percentage: value dalam persen (contoh: 15 = 15%)
- **min_order** (decimal): Minimal order amount untuk bisa apply diskon. Contoh: 100000 = minimum pembelian Rp 100.000
- **max_discount** (decimal, nullable): Maksimal diskon yang bisa didapat (utama untuk percentage type). Contoh: 100000 = diskon max Rp 100.000
- **usage_limit** (integer, nullable): Berapa kali kode bisa dipakai. Null = unlimited
- **used_count** (integer): Tracking berapa kali sudah dipakai. Auto-increment saat order apply diskon
- **starts_at** (datetime): Kapan diskon mulai berlaku
- **expires_at** (datetime): Kapan diskon expired
- **is_active** (boolean): Toggle aktif/non-aktif (bisa untuk quick disable tanpa delete)

---

## 🔧 Discount Calculation Logic

### **Calculation Example 1: Fixed Amount**
```
Diskon Code: WELCOME50
Type: fixed_amount
Value: 50000
Min Order: 100000
Max Discount: NULL (tidak ada cap)

Order Total: Rp 250.000
Diskon Applied: Rp 50.000
Final Total: Rp 200.000
```

### **Calculation Example 2: Percentage with Cap**
```
Diskon Code: SUMMER20
Type: percentage
Value: 20
Min Order: 500000
Max Discount: 100000

Order Total: Rp 1.000.000
Calculated Discount: 1.000.000 × 20% = Rp 200.000
Capped Discount: Min(200.000, 100.000) = Rp 100.000
Final Total: Rp 900.000
```

### **Validation Checks**
```
✓ Code belum expired (now < expires_at)
✓ Code sudah aktif (now >= starts_at)
✓ is_active = true
✓ Order total >= min_order
✓ used_count < usage_limit (jika usage_limit tidak null)
✓ Code exists di database

✗ Jika salah satu validasi gagal, diskon tidak bisa diapply
```

---

## 💾 Validation Rules (Admin Create/Edit)

```php
'code' => 'required|string|uppercase|unique:discounts,code',
'type' => 'required|in:fixed_amount,percentage',
'value' => 'required|numeric|min:0',
'min_order' => 'required|numeric|min:0',
'max_discount' => 'nullable|numeric|min:0',
'usage_limit' => 'nullable|integer|min:1',
'starts_at' => 'required|date',
'expires_at' => 'required|date|after:starts_at',
'is_active' => 'boolean',
```

**Custom Validations:**
- Value tidak boleh 0
- Expires_at harus lebih besar dari starts_at
- Code harus uppercase & alphanumeric

---

## 🎯 Frontend Components

### **DiscountIndex (Admin)**
- Table columns: code, type, value, min_order, max_discount, usage_limit, used_count, status, actions
- Filters: by status (active/inactive), by type, by date range
- Search: by code
- Badges: 
  - Type badge (fixed / percentage)
  - Status badge (active / inactive, expired)
  - Usage badge (2/10 usage)
- Actions: view, edit, activate/deactivate, delete

### **DiscountForm (Create/Edit)**
- Code input (auto-uppercase)
- Type radio buttons: "Fixed Amount" / "Percentage"
- Value input (conditional label: "Rp" atau "%")
- Min order input (Rp)
- Max discount input (Rp, optional)
- Usage limit input (nullable)
- Start date picker
- End date picker
- Active toggle
- Submit button

### **DiscountPreview Component**
- Show calculated discount value untuk given order total
- Real-time calculation saat user input order total
- Show warning jika discount not applicable

---

## 📊 Discount Application Flow

```
Customer Input Discount Code at Checkout
    ↓
Validate Code:
  - Exist?
  - Active?
  - Within date range?
  - Usage limit not exceeded?
    ↓
Check Order Eligibility:
  - Order total >= min_order?
    ↓
Calculate Discount:
  - If type = fixed_amount: deduct = value
  - If type = percentage: deduct = (total × value / 100), cap by max_discount
    ↓
Update Order:
  - Set discount_id
  - Calculate final_total = total - deduct
  - Increment used_count
    ↓
Show Applied Discount in Order Detail
```

---

## 🔐 Authorization

- **View List**: Admin only
- **Create/Edit/Delete**: Admin only
- **Activate/Deactivate**: Admin only
- **Apply (Frontend)**: Public (customer)

---

## 📈 Analytics & Reporting

- Total discounts issued
- Total discount amount deducted
- Most used code
- Code effectiveness (usage_count / active_count)
- Revenue impact (total sales - total discount)

---

## ⚠️ Edge Cases & Considerations

1. **Expired Code Handling**:
   - Cron job untuk auto set is_active=false expired codes
   - Validasi backend: reject jika now() > expires_at

2. **Usage Limit Edge Case**:
   - Race condition: 2 concurrent orders apply kode yang sudah reached limit
   - Solution: Implement database lock saat increment used_count

3. **Discount Stacking**:
   - Current: Only 1 discount per order (discount_id)
   - Future: Support multiple discounts per order (pivot table needed)

4. **Percentage vs Fixed Trade-off**:
   - Percentage incentive more for big orders
   - Fixed amount incentive more for small orders
   - Admin strategy: Mix both untuk different customer segments

5. **Min Order Threshold**:
   - Set strategically untuk encourage higher order values
   - Too high: customers won't meet, wasted discount code
   - Too low: discounts used on every order, less revenue impact
